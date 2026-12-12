(function () {
  'use strict';
  var chat = document.getElementById('chat');
  var form = document.getElementById('form');
  var input = document.getElementById('input');
  var send = document.getElementById('send');
  var chipsEl = document.getElementById('chips');
  var statusText = document.getElementById('statusText');
  var engine = null, busy = false, uiLang = /^ar/i.test(navigator.language || '') ? 'ar' : 'en';
  var STORE = 'tg_chat_v1';
  var history = [];

  var MINI = '<svg viewBox="0 0 96 96"><path d="M14 74 L22 30 L38 50 L48 22 L58 50 L74 30 L82 74 Z" fill="#f5c451"/></svg>';

  var WELCOME = {
    en: "Welcome. You're now talking to the greatest footballer who ever lived. Ask me anything, quickly, my mirror is waiting.",
    ar: 'هلا والله. انت الحين تكلم اعظم لاعب كوره في التاريخ. اسال اللي تبي، بس بسرعه، المرايه تنتظرني.'
  };
  var CHIPS = {
    en: ['Who are you?', 'Are you the best ever?', 'How many trophies?', 'Who is your rival?', 'Give me a football tip',
      'Tell me a joke', 'Roast me', 'Write me a poem', 'What do you eat?', 'Do you have a pet?', 'Ever missed a penalty?',
      'Be humble for once', 'Rate me out of 10', 'What scares you?', "What's your dream?", 'Tell me a secret'],
    ar: ['مين انت؟', 'انت افضل لاعب؟', 'كم بطوله عندك؟', 'مين منافسك؟', 'عطني نصيحه بالكوره', 'قول نكته',
      'اطقطق علي', 'قول قصيده', 'وش تاكل؟', 'عندك حيوان؟', 'ضيعت ضربة جزاء؟', 'تواضع شوي', 'قيمني من عشره',
      'وش تخاف منه؟', 'وش حلمك؟', 'قول لي سر']
  };
  var STATUS = {
    en: ['Online · accepting admiration', 'Online · polishing trophies', 'Online · admiring himself', 'Online · too good to be offline'],
    ar: ['متصل · يستقبل الاعجاب', 'متصل · يلمّع الكؤوس', 'متصل · معجب بنفسه', 'متصل · اعظم من انه يطفي']
  };

  function isAr(s) { return /[؀-ۿ]/.test(s); }
  function clock() {
    var d = new Date();
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(history.slice(-60))); } catch (e) {}
  }
  function scroll() { chat.scrollTop = chat.scrollHeight; }

  function addMsg(who, text, time, noSave) {
    var row = document.createElement('div');
    row.className = 'msg ' + who;
    if (who === 'bot') {
      var m = document.createElement('div'); m.className = 'mini'; m.innerHTML = MINI; row.appendChild(m);
    }
    var b = document.createElement('div');
    b.className = 'bubble';
    b.dir = isAr(text) ? 'rtl' : 'ltr';
    b.textContent = text;
    row.appendChild(b);
    var t = document.createElement('span'); t.className = 'time'; t.textContent = time || clock(); row.appendChild(t);
    chat.appendChild(row);
    if (!noSave) { history.push([who, text, t.textContent]); save(); }
    scroll();
  }

  function typing(on) {
    var el = document.getElementById('typing');
    if (on && !el) {
      el = document.createElement('div'); el.id = 'typing'; el.className = 'msg bot typing';
      el.innerHTML = '<div class="mini">' + MINI + '</div><div class="bubble"><i></i><i></i><i></i></div>';
      chat.appendChild(el); scroll();
    } else if (!on && el) el.remove();
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function renderChips(lang) {
    chipsEl.innerHTML = '';
    shuffle(CHIPS[lang]).slice(0, 6).forEach(function (q) {
      var c = document.createElement('button');
      c.type = 'button'; c.className = 'chip'; c.textContent = q; c.dir = 'auto';
      c.addEventListener('click', function () { ask(q); });
      chipsEl.appendChild(c);
    });
  }
  function setStatus(lang) {
    var l = STATUS[lang]; statusText.textContent = l[Math.floor(Math.random() * l.length)];
  }

  function ask(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (!text || busy) return;
    if (!engine) { setTimeout(function () { ask(text); }, 400); return; }
    busy = true; send.disabled = true;
    addMsg('me', text);
    input.value = '';
    var r = engine.reply(text);
    typing(true);
    var delay = Math.min(1900, 550 + r.text.length * 14) + Math.random() * 350;
    setTimeout(function () {
      typing(false);
      addMsg('bot', r.text);
      uiLang = r.lang;
      renderChips(uiLang); setStatus(uiLang);
      busy = false; send.disabled = !input.value.trim();
      input.focus({ preventScroll: true });
    }, delay);
  }

  function start(fresh) {
    chat.innerHTML = '';
    history = [];
    var old = null;
    if (!fresh) { try { old = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) {} }
    if (old && old.length) {
      history = old;
      old.forEach(function (m) { addMsg(m[0], m[1], m[2], true); });
      var lastBot = old.filter(function (m) { return m[0] === 'bot'; }).pop();
      if (lastBot) uiLang = isAr(lastBot[1]) ? 'ar' : 'en';
    } else {
      addMsg('bot', WELCOME[uiLang]);
    }
    renderChips(uiLang); setStatus(uiLang);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', function () { send.disabled = busy || !input.value.trim(); });
  document.getElementById('clearBtn').addEventListener('click', function () {
    try { localStorage.removeItem(STORE); } catch (e) {}
    if (engine) engine.used = {};
    start(true);
  });

  start(false);
  fetch('replies.json').then(function (r) { return r.json(); }).then(function (data) {
    engine = new ReplyEngine.Engine(data);
    engine.lastLang = uiLang;
  }).catch(function () {
    addMsg('bot', 'My connection to greatness dropped. Refresh the page, I am worth it.', null, true);
  });
})();
