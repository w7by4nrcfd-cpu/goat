(function () {
  'use strict';
  var chat = document.getElementById('chat');
  var scroller = document.getElementById('scroll');
  var form = document.getElementById('form');
  var input = document.getElementById('input');
  var send = document.getElementById('send');
  var tools = document.getElementById('tools');
  var chipsEl = document.getElementById('chips');
  var statusText = document.getElementById('statusText');
  var engine = null, busy = false, uiLang = /^ar/i.test(navigator.language || '') ? 'ar' : 'en';
  var STORE = 'tg_chat_v2';
  var history = [];
  var lastWho = null;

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
  var STATUS = { en: 'Active now', ar: 'متصل الحين' };

  // Playful answers for the decorative buttons (call, video, camera...)
  var FUN = {
    call: { en: ["Calling the greatest? My agent screens calls from fans. Type instead, it's an honour already.",
                 "The greatest doesn't do phone calls. My voice is reserved for victory speeches."],
            ar: ['تتصل على الاعظم؟ مدير اعمالي يفلتر مكالمات المعجبين. اكتب احسن، وهذا شرف لك.',
                 'الاعظم ما يرد على اتصالات. صوتي محجوز لخطابات الفوز.'] },
    video: { en: ['Video call? Your screen is too small for this much greatness.',
                  "A video call with me needs a stadium-sized screen. Let's keep it to text."],
             ar: ['مكالمة فيديو؟ شاشتك صغيره على هالكميه من العظمه.',
                  'مكالمة فيديو معي تحتاج شاشة بحجم ملعب. خلنا على الكتابه.'] },
    camera: { en: ['No cameras, please. Photographers already took a thousand photos of me today.',
                   'You want to send me a photo? I only look at photos of myself.'],
              ar: ['بدون كاميرات لو سمحت، المصورين صوروني الف صوره اليوم.',
                   'تبي ترسل لي صوره؟ انا ما اطالع الا صوري.'] },
    mic: { en: ['Voice notes? My ears only listen to the crowd chanting for me.',
                "Save your voice. Type it, and I'll pretend it's worthy of me."],
           ar: ['فويس؟ اذاني ما تسمع الا الجمهور يهتف لي.', 'وفر صوتك، اكتب وانا بتظاهر انه يستاهلني.'] },
    photo: { en: ["If it isn't a photo of me, I'm not interested.", 'My gallery is 100% me. Perfect collection.'],
             ar: ['اذا ما هي صوره لي، ما تهمني.', 'معرض صوري كله انا، مجموعه كامله.'] },
    sticker: { en: ['The only sticker I accept is a golden crown.', "Stickers? I'm the poster every kid puts on their wall."],
               ar: ['الملصق الوحيد اللي اقبله تاج ذهبي.', 'ملصقات؟ انا البوستر اللي كل طفل يعلقه بغرفته.'] },
    plus: { en: ['More? There is nothing more than me.', 'You want extra options? I am the extra option.'],
            ar: ['تبي اكثر؟ ما فيه شي اكثر مني.', 'تبي خيارات زياده؟ انا الخيار الزياده.'] },
    profile: { en: ["My profile: the best player in history. That's the whole biography, nothing else fits.",
                    'Profile summary: undefeated at being amazing. Every stat is perfect, obviously.'],
               ar: ['ملفي: افضل لاعب في التاريخ. هذي السيره كامله، ما تحتاج زياده.',
                    'ملخص الملف: ما انهزمت في الروعه ولا مره. والاحصائيات كلها كامله.'] },
    trophies: { en: ['Six golden orbits, countless titles, and a trophy room with its own trophy room.',
                     'My trophies need their own postcode. Next question.'],
                ar: ['ست جوائز ذهبيه، بطولات ما تنعد، وغرفة كؤوس لها غرفة كؤوس.', 'كؤوسي تحتاج عنوان بريدي خاص فيها. السؤال اللي بعده.'] },
    block: { en: ["Block me? You can't block greatness. It finds a way.", 'Nice try. Nobody has ever stopped me, not even the best defenders.'],
             ar: ['تبلكني؟ العظمه ما تنبلك، تلقى طريقها.', 'محاوله حلوه، حتى اقوى المدافعين ما قدروا يوقفوني.'] },
    about: { en: ['This is a fictional character made for fun. Not a real person or player. But the arrogance is 100% real.'],
             ar: ['هذي شخصيه خياليه للتسليه، مو شخص حقيقي ولا لاعب حقيقي. بس التكبر حقيقي ميه بالميه.'] }
  };

  function isAr(s) { return /[؀-ۿ]/.test(s); }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(history.slice(-60))); } catch (e) {} }
  function scroll() { scroller.scrollTop = scroller.scrollHeight; }
  function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }

  function stamp() {
    var d = new Date();
    var s = document.createElement('div');
    s.className = 'stamp';
    s.textContent = (uiLang === 'ar' ? 'اليوم ' : 'Today ') + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    chat.appendChild(s);
  }

  function addMsg(who, text, noSave) {
    var row = document.createElement('div');
    row.className = 'msg ' + who + (lastWho && lastWho !== who ? ' gap' : '');
    if (who === 'bot') {
      var a = document.createElement('div');
      a.className = 'ava xs';
      a.innerHTML = '<svg><use href="#face"/></svg>';
      row.appendChild(a);
    }
    var b = document.createElement('div');
    b.className = 'bubble';
    b.dir = isAr(text) ? 'rtl' : 'ltr';
    b.textContent = text;
    row.appendChild(b);
    chat.appendChild(row);
    lastWho = who;
    if (!noSave) { history.push([who, text]); save(); }
    scroll();
  }

  function typing(on) {
    var el = document.getElementById('typing');
    if (on && !el) {
      el = document.createElement('div'); el.id = 'typing';
      el.className = 'msg bot typing' + (lastWho === 'me' ? ' gap' : '');
      el.innerHTML = '<div class="ava xs"><svg><use href="#face"/></svg></div><div class="bubble"><i></i><i></i><i></i></div>';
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
  function setStatus(lang) { statusText.textContent = STATUS[lang]; }

  function botSay(text, lang) {
    busy = true;
    typing(true);
    var delay = Math.min(1900, 550 + text.length * 14) + Math.random() * 350;
    setTimeout(function () {
      typing(false);
      addMsg('bot', text);
      if (lang) uiLang = lang;
      renderChips(uiLang); setStatus(uiLang);
      busy = false;
    }, delay);
  }

  function ask(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (!text || busy) return;
    if (!engine) { setTimeout(function () { ask(text); }, 400); return; }
    addMsg('me', text);
    input.value = ''; syncComposer();
    var r = engine.reply(text);
    botSay(r.text, r.lang);
  }

  function syncComposer() {
    var has = !!input.value.trim();
    send.hidden = !has;
    tools.hidden = has;
  }

  function start(fresh) {
    chat.innerHTML = '';
    history = []; lastWho = null;
    var old = null;
    if (!fresh) { try { old = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) {} }
    if (old && old.length) {
      var lastBot = old.filter(function (m) { return m[0] === 'bot'; }).pop();
      if (lastBot) uiLang = isAr(lastBot[1]) ? 'ar' : 'en';
      stamp();
      history = old;
      old.forEach(function (m) { addMsg(m[0], m[1], true); });
    } else {
      stamp();
      addMsg('bot', WELCOME[uiLang]);
    }
    renderChips(uiLang); setStatus(uiLang);
    if (engine) engine.lastLang = uiLang;
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', syncComposer);
  document.getElementById('backBtn').addEventListener('click', function () {
    try { localStorage.removeItem(STORE); } catch (e) {}
    if (engine) engine.used = {};
    start(true);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-fun]'), function (el) {
    el.addEventListener('click', function () {
      if (busy) return;
      var f = FUN[el.getAttribute('data-fun')];
      if (f) botSay(pickOne(f[uiLang]), uiLang);
    });
  });

  start(false);
  fetch('replies.json').then(function (r) { return r.json(); }).then(function (data) {
    engine = new ReplyEngine.Engine(data);
    engine.lastLang = uiLang;
  }).catch(function () {
    addMsg('bot', 'My connection to greatness dropped. Refresh the page, I am worth it.', true);
  });
})();
