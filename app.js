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
  var STORE='cr7_conversation_v3', history=[], lastWho=null;
  var WELCOME={ar:'عندك دقيقة مع كريستيانو. تبي تعرف كيف سجلت المقصية، ولا جاي تحاول تقنعني إن ميسي أفضل؟ 😏',en:'You’ve got a minute with Cristiano. Are we talking about my bicycle kick, or are you here to try to convince me Messi is better? 😏'};
  var CHIPS={ar:['وين كأس العالم؟ 😂','وش بتسوي لو وصلت ألف هدف؟','وش أكثر شي تحبه؟','وش سر رقم 7؟','ذاك الهدف اللي طرت فيه','مين سجل في نهائي اليورو؟','ميسي أفضل منك','كم هدف سجلت مع مدريد؟','كم كرة ذهبية عندك؟','ليش أنت مغرور؟','احك لي عن المقصية','كيف كانت بدايتك؟','كم عمرك؟','لو صرت بطاطس؟','اختبرني','كيف أتدرب؟','وش سويت مع النصر؟','كم دوري أبطال عندك؟'],en:['Where is your World Cup? 😂','What if you hit 1000 goals?','What do you love most?','Why number 7?','That goal in the air','Messi is better','Goals for Madrid?','How many Ballons d’Or?','Why so arrogant?','That bicycle kick','Your first club?','How old are you?','What if you were a cat?','Quiz me','Training advice?','Your Al Nassr record?','Champions League titles?']};
  var STATUS={ar:'cristiano',en:'cristiano'},FUN={about:{ar:['محاكاة ساخرة لكريستيانو وليست محادثة مع اللاعب. الردود المحلية بالعربية والإنجليزية. زر AI يفعّل الأسئلة المفتوحة عبر Puter وقد يخطئ.'],en:['A playful Ronaldo simulation, not the real player. Local replies support Arabic and English. AI enables open questions via Puter and can make mistakes.']}};
  for(const k of ['call','video','mic','plus'])FUN[k]={ar:['هالميزة غير متاحة حاليًا. خلّنا نشوف إذا سؤالك يستحق وقتي.'],en:['This feature is unavailable for now. Let’s see if your question is worth my time.']};
  const toggle=document.getElementById('aiMode');
  let enabled=false,epoch=0,context=[];
  function mode(v){enabled=v;toggle.textContent=v?'AI on':'AI off';toggle.setAttribute('aria-pressed',String(v));context=[]}
  toggle.onclick=async()=>{
    if(busy)return;
    if(enabled){mode(false);return}
    if(!confirm('Enable open-ended replies? New messages and recent AI turns will be sent to Puter. Sign-in required. Usage may cost credits. No live stats.'))return;
    toggle.disabled=true;
    try{
      if(!window.puter)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='https://js.puter.com/v2/';s.onload=ok;s.onerror=fail;document.head.append(s)});
      if(!puter.auth.isSignedIn())await puter.auth.signIn();
      if(!puter.auth.isSignedIn())throw Error();
      mode(true)
    }catch{alert('Puter sign-in unavailable. Local chat is still active.')}finally{toggle.disabled=false}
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

  const pack=window.crStickers, picker=document.getElementById('picker'), trigger=document.querySelector('[data-fun="sticker"]'), grid=document.getElementById('memeGrid');
  function picture(i){
    const im=new Image();im.alt=pack[i][0];im.src='meme-'+(9624+i)+'.jpg';return im
  }
  trigger.onclick=()=>{if(!busy)picker.showModal()}
  picker.onclick=e=>{if(e.target===picker)picker.close()}
  document.getElementById('closePack').onclick=()=>picker.close()
  pack.forEach(([label],i)=>{
    const key=document.createElement('button');key.type='button';key.setAttribute('aria-label','Send '+label);key.append(picture(i));grid.append(key);
    key.onclick=()=>{
      if(busy)return;
      picker.close();
      addMsg('sticker',i);
      botSay(pack[i][1],uiLang)
    }
  })
  function clipNode(n){
    const v=document.createElement('video')
    v.playsInline=true;v.controls=true;v.preload='none';v.poster='poster'+n+'.jpg';v.src='clip'+n+'.mp4'
    v.setAttribute('aria-label','Sent video '+n)
    v.style.aspectRatio=['512/910','682/512','512/910','814/512'][n-1]
    return v
  }
  function setupLens(){
    const by=id=>document.getElementById(id)
    const dialog=by('lens'),feed=by('feed'),player=by('watchClip'),still=by('still')
    let facing='environment',ticket=0,page='',selected=0,photo=''
    function stop(){
      ticket++
      feed.srcObject?.getTracks().forEach(track=>track.stop())
      feed.srcObject=null;player.pause();player.removeAttribute('src');player.load()
      still.removeAttribute('src');photo=''
    }
    function show(mode){
      stop();page=mode
      if(!dialog.open){document.querySelectorAll('#chat video').forEach(v=>v.pause());dialog.showModal()}
      const camera=mode==='camera',studio=mode==='studio'
      by('lensTitle').textContent=studio?'Studio':mode==='photo'?'Photo · This session only':'Message Cristiano Ronaldo'
      by('lensBack').style.visibility=camera?'hidden':'visible'
      for(const id of ['studioThumb','snapShot','swapLens','cameraNote'])by(id).hidden=!camera
      for(const id of ['clips','studioNote','camReturn'])by(id).hidden=!studio
      by('shareClip').hidden=studio||camera;player.hidden=mode!=='preview';still.hidden=mode!=='photo';feed.hidden=true
      if(studio)by('clips').scrollTop=0
    }
    async function camera(){
      show('camera')
      const ref=ticket
      by('noteText').textContent='Allow camera access for a live preview, or open Studio below.'
      by('retryCam').hidden=true;by('snapShot').disabled=true
      try{
        const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:facing}},audio:false})
        if(ref!==ticket||!dialog.open){stream.getTracks().forEach(t=>t.stop());return}
        feed.muted=true;feed.srcObject=stream;feed.hidden=false
        feed.style.transform=(stream.getVideoTracks()[0].getSettings().facingMode||facing)==='user'?'scaleX(-1)':''
        await feed.play()
        if(ref!==ticket)return
        by('cameraNote').hidden=true;by('snapShot').disabled=false
      }catch(e){
        if(ref!==ticket)return
        stop();feed.hidden=true;by('retryCam').hidden=false
        by('noteText').textContent='Camera unavailable. Allow camera access in your browser or tap Studio below to see all four videos.'
      }
    }
    function studio(){show('studio')}
    function back(){page==='preview'?studio():camera()}
    function exit(){stop();dialog.close()}
    by('lensClose').onclick=exit;dialog.oncancel=stop
    by('lensBack').onclick=back;by('camReturn').onclick=camera
    by('studioThumb').onclick=studio;by('retryCam').onclick=camera
    by('swapLens').onclick=()=>{facing=facing==='environment'?'user':'environment';camera()}
    by('snapShot').onclick=()=>{
      if(!feed.videoWidth)return
      const c=document.createElement('canvas'),ratio=Math.min(1,1280/Math.max(feed.videoWidth,feed.videoHeight))
      c.width=feed.videoWidth*ratio;c.height=feed.videoHeight*ratio
      c.getContext('2d').drawImage(feed,0,0,c.width,c.height)
      show('photo');photo=c.toDataURL('image/jpeg',.85);still.src=photo
    }
    ;['0:08','0:07','0:19','0:41'].forEach((label,i)=>{
      const n=i+1,b=document.createElement('button')
      b.setAttribute('aria-label','Preview video '+n)
      b.innerHTML='<img src="poster'+n+'.jpg" alt=""><span>▶ '+label+'</span>'
      b.onclick=()=>{show('preview');selected=n;player.poster='poster'+n+'.jpg';player.src='clip'+n+'.mp4';player.play().catch(()=>{})}
      by('clips').append(b)
    })
    const reactions = [
      'حطيت ترامب والنسر والبرجر عشان تغطي عليّ، وبرضه أول واحد شفته أنا 😂',
      'تقول يصفقون لي مهما سويت؟ طيب ليه أنت حافظ حتى متى ابتسمت؟ 😂',
      'جمعت طيحاتي في ١٩ ثانية؟ جرّب تجمع أهدافي وعلّمني كم جزء يطلع معك 😏',
      'أنا وليو لعبنا كلاسيكو، وأنت رجعت البيت سويت لنا مسلسل تركي 😭'
    ]
    by('shareClip').onclick=()=>{
      if(page==='preview'){
        if(busy){
          const send=by('shareClip')
          send.disabled=true
          send.textContent='Waiting…'
          const retry=setInterval(()=>{
            if(!busy||!dialog.open||page!=='preview'){
              clearInterval(retry)
              send.disabled=false
              send.textContent='Send'
            }
          },150)
          return
        }
        addMsg('clip',selected)
        botSay(reactions[selected-1],uiLang)
      }
      if(page==='photo'&&photo)addMsg('localPhoto',photo,true)
      exit();scroll()
    }
    document.querySelector('[data-fun="camera"]').onclick=camera
    document.querySelector('[data-fun="photo"]').onclick=studio
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&dialog.open&&page==='camera')exit()})
    window.addEventListener('pagehide',()=>{if(dialog.open)exit()})
  }
  setupLens()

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
    if(who==='sticker'){
      if(!Number.isInteger(text)||!pack[text])return;
      row.className='msg me gap sentMeme';b=picture(text)
    }
    if(who==='clip'||who==='localPhoto'){
      row.className='msg me gap mediaPost'
      if(who==='clip'){
        if(!Number.isInteger(text)||text<1||text>4)return
        b=clipNode(text)
      }else{
        if(typeof text!=='string'||!text.startsWith('data:image/jpeg;base64,'))return
        b=new Image();b.alt='Photo · this session only';b.onload=scroll;b.src=text
      }
    }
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
    var delay = Math.min(1200, 350 + text.length * 8) + Math.random() * 350;
    const turn=epoch;setTimeout(function () {if(turn!==epoch)return;
      typing(false);
      addMsg('bot', text);
      if (lang) uiLang = lang;
      renderChips(uiLang); setStatus(uiLang);
      busy = false;
    }, delay);
  }

  async function ask(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (!text || busy) return;

    addMsg('me', text);
    input.value = ''; syncComposer();
    var r = engine.reply(text);
    if(!enabled){botSay(r.text,r.lang);return}
    const turn=epoch, user={role:'user',content:text};
    busy=true;typing(true);
    try{
      const prompt='You are an unofficial playful fictional Cristiano Ronaldo chat simulation. Never claim real identity, contact or private access. Answer the actual question first, in first person, then one sharp, extremely cocky football boast. Speak natural Saudi Arabic when Arabic, otherwise match the user language. Avoid repetitive catchphrases. Use public historical facts only. No live data, fabricated quotes, private claims or guessed numbers. Admit uncertainty. Keep to 1-4 sentences. Resolve vague pronouns from the prior turns. If still unclear, ask one focused question with two options. Use the following as a draft only when relevant, never as an actual quote or an announcement of future plans: '+(r.known||r.scripted?r.text:'');
      const res=await Promise.race([puter.ai.chat([{role:'system',content:prompt},...context.slice(-12),user],false,{model:'gpt-4o-mini'}),new Promise((_,reject)=>setTimeout(reject,30000))]);
      if(turn!==epoch)return;
      const reply=res?.message?.content;
      if(typeof reply!=='string'||!reply.trim())throw Error();
      context.push(user,{role:'assistant',content:reply});context=context.slice(-12);
      typing(false);addMsg('bot',reply);uiLang=r.lang;renderChips(uiLang);busy=false;
    }catch{if(turn!==epoch)return;typing(false);mode(false);botSay((r.lang==='ar'?'تعذر الاتصال بالذكاء الاصطناعي. رجعنا للوضع المحلي.\n':'AI unavailable. Back to local chat.\n')+r.text,r.lang)}
  }

  function syncComposer() {
    var has = !!input.value.trim();
    send.hidden = !has;
    tools.hidden = has;
  }

  function start(fresh) {
    epoch++;busy=false;context=[];engine=new ReplyEngine.Engine();
    chat.innerHTML = '';
    history = []; lastWho = null;
    var old = null;
    if (!fresh) { try { old = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) {} }
    if (old && old.length) {
      var lastBot = old.filter(function (m) { return m[0] === 'bot'; }).pop();
      if (lastBot) uiLang = isAr(lastBot[1]) ? 'ar' : 'en';
      stamp();
      history = old; engine.restore(old);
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
    input.value=''; syncComposer();
    start(true);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-fun]'), function (el) {
    el.addEventListener('click', function () {
      if (busy) return;
      var f = FUN[el.getAttribute('data-fun')];
      if (f) botSay(pickOne(f[uiLang]), uiLang);
    });
  });

  engine=new ReplyEngine.Engine(); start(false);
})();
