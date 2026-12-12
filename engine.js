/* Reply engine: picks a prewritten reply by matching keywords. No server, no AI. */
(function (root) {
  'use strict';

  var AR_RE = /[؀-ۿ]/;
  var LAT_RE = /[A-Za-z]/;
  var EMOJI_RE = /\p{Extended_Pictographic}/u;

  function normalize(text) {
    var t = String(text || '').toLowerCase();
    t = t.replace(/<3/g, ' ❤ ');
    t = t.replace(/[ً-ٰٟـ]/g, '');      // tashkeel + tatweel
    t = t.replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    t = t.replace(/[’'`´]/g, '');                           // dont, whats, im
    t = t.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
    t = t.replace(/[^\p{L}\p{N}\p{Extended_Pictographic}\s]/gu, ' ');
    t = t.replace(/(\p{L})\1{2,}/gu, '$1$1');               // soooo -> soo, ههههه -> هه
    return t.replace(/\s+/g, ' ').trim();
  }

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function lev1(a, b) {               // true if edit distance <= 1
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, diff = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return diff + (la - i) + (lb - j) <= 1;
  }

  var AR_PREFIX = '(?:و|ف)?(?:ب|ك|ل)?';
  var AR_PREFIXES = ['وال', 'بال', 'فال', 'كال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل', 'ك'];

  function stripArPrefix(tok) {
    for (var i = 0; i < AR_PREFIXES.length; i++) {
      var p = AR_PREFIXES[i];
      if (tok.length - p.length >= 3 && tok.indexOf(p) === 0) return tok.slice(p.length);
    }
    return tok;
  }

  function Engine(data) {
    this.intents = [];
    this.fallback = null;
    var self = this;
    data.forEach(function (row) {
      var it = { id: row[0], p: row[1] || 1, en: row[4], ar: row[5], kws: [] };
      [['en', row[2]], ['ar', row[3]]].forEach(function (pair) {
        var lang = pair[0];
        (pair[1] || []).forEach(function (raw) {
          var isEmoji = EMOJI_RE.test(raw) && !/\p{L}/u.test(raw);
          var kw = isEmoji ? raw.replace(/️/g, '') : normalize(raw);
          if (!kw) return;
          var words = kw.split(' ').length;
          var k = { lang: lang, kw: kw, words: words, emoji: isEmoji,
            w: isEmoji ? 3 : words * 3 + Math.min(kw.length, 14) / 3 };
          if (!isEmoji) {
            k.re = lang === 'en'
              ? new RegExp('(?:^| )' + esc(kw) + '(?:s|es)?(?= |$)')
              : new RegExp('(?:^| )' + AR_PREFIX + '(?:ال)?' + esc(kw));
            k.fuzzy = words === 1 && kw.length >= 5;
          }
          it.kws.push(k);
        });
      });
      if (it.id === 'fallback') self.fallback = it; else self.intents.push(it);
    });
    this.used = {};
    this.last = null;
  }

  Engine.prototype.detectLang = function (text) {
    var ar = 0, lat = 0;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (AR_RE.test(c)) ar++; else if (LAT_RE.test(c)) lat++;
    }
    if (ar > lat) return 'ar';
    if (lat > 0) return 'en';
    return null;   // emoji / numbers / other scripts
  };

  Engine.prototype.score = function (text) {
    var norm = normalize(text);
    var raw = String(text).replace(/️/g, '');
    var toks = norm.split(' ').filter(Boolean);
    var arToks = toks.filter(function (t) { return AR_RE.test(t); }).map(stripArPrefix);
    var enToks = toks.filter(function (t) { return LAT_RE.test(t); });
    var best = null;
    this.intents.forEach(function (it) {
      var hits = [];
      it.kws.forEach(function (k) {
        if (k.emoji) { if (raw.indexOf(k.kw) !== -1) hits.push(k.w); return; }
        if (k.re.test(norm)) { hits.push(k.w); return; }
        if (k.fuzzy) {
          var pool = k.lang === 'en' ? enToks : arToks;
          for (var i = 0; i < pool.length; i++) {
            var t = pool[i];
            if (t.length >= 4 && t[0] === k.kw[0] && lev1(t, k.kw)) { hits.push(k.w * 0.6); return; }
          }
        }
      });
      if (!hits.length) return;
      hits.sort(function (a, b) { return b - a; });
      var s = hits[0];
      for (var i = 1; i < hits.length; i++) s += hits[i] * 0.3;
      s += (it.p - 1) * 2.5;
      if (!best || s > best.s) best = { it: it, s: s };
    });
    return best;
  };

  // Some intents mix two moods (morning vs night): drop replies that clash with the message.
  var MOOD = {
    good_morning_night: function (norm) {
      if (/morning|صباح|صبحك|^صبح/.test(norm)) return /night|sleep|dream|bed|نوم|تصبح|الليل|بالليل|احلام|نام|مسا/;
      if (/night|evening|مسا|تصبح|ليل/.test(norm)) return /morning|breakfast|wake|صباح|فطور|صحيت/;
      return null;
    }
  };

  Engine.prototype.pick = function (it, lang, avoid) {
    var all = it[lang];
    var list = avoid ? all.filter(function (r) { return !avoid.test(r.toLowerCase()); }) : all;
    if (list.length < 3) list = all;
    var key = it.id + ':' + lang + ':' + list.length;
    var used = this.used[key] || (this.used[key] = []);
    if (used.length >= list.length) used.length = 0;
    var idx, tries = 0;
    do { idx = Math.floor(Math.random() * list.length); tries++; }
    while (used.indexOf(idx) !== -1 && tries < 200);
    used.push(idx);
    return list[idx];
  };

  Engine.prototype.reply = function (text) {
    var lang = this.detectLang(text) || this.lastLang || 'en';
    this.lastLang = lang;
    var m = this.score(text);
    var it = (m && m.s >= 2) ? m.it : this.fallback;
    // avoid answering the same intent three times in a row with nothing new matched
    var avoid = MOOD[it.id] ? MOOD[it.id](normalize(text)) : null;
    return { text: this.pick(it, lang, avoid), lang: lang, intent: it.id };
  };

  root.ReplyEngine = { Engine: Engine, normalize: normalize };
  if (typeof module !== 'undefined') module.exports = root.ReplyEngine;
})(typeof window !== 'undefined' ? window : globalThis);
