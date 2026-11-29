/* ===================== APP STATE / ROUTER =====================
   Same router, progress, check-in and voice system as the other English for
   Communication units. "Meet My Friend" plays a recording; other listening uses
   the browser's text-to-speech (American English). Classroom slides: present.js. */
let current = 0;
let unitState = {};
const app = document.getElementById('app');
const progressWrap = document.getElementById('progressWrap');

function buildProgress(){
  progressWrap.innerHTML = '';
  SECTION_META.forEach((s,i)=>{
    const wrap = document.createElement('div');
    wrap.className = 'dot-wrap';
    wrap.title = s.label;
    const d = document.createElement('div');
    d.className = 'dot' + (i===current?' active':'') + (i<current?' done':'');
    wrap.setAttribute('role','button');
    wrap.tabIndex = 0;
    wrap.setAttribute('aria-label', `Go to ${s.label}`);
    wrap.appendChild(d);
    wrap.addEventListener('click', ()=>{ current = i; renderAll(); });
    wrap.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); current = i; renderAll(); } });
    progressWrap.appendChild(wrap);
  });
}

/* ===================== DATA COLLECTION MODULE ===================== */
const DATA_ENDPOINT = "https://script.google.com/macros/s/AKfycbxDECOuXf3HMxPVLT1fhfOHE5g-Gq1juG5enaCoUrShk9vEMfctgy-URKmqmvPGeoE/exec";

const TRACKED_ACTIVITIES = ['s1','s2','s3','s4','s5','s6','s7','exit'];

const Progress = {
  studentId:'', firstName:'', lastName:'', studentName:'',
  date:'', startTime:'',
  activities:{}
};
let pendingRecords = [];

function isEndpointConfigured(){
  return typeof DATA_ENDPOINT === 'string' && DATA_ENDPOINT.trim() !== '' && DATA_ENDPOINT.indexOf('PASTE_') !== 0;
}
function buildRecord(activity, {score=null, completionStatus='completed', answers=''}={}){
  return {
    studentId: Progress.studentId,
    studentName: Progress.studentName,
    course: COURSE_META.course,
    unit: COURSE_META.unit,
    date: Progress.date,
    timestamp: new Date().toISOString(),
    activity, score, completionStatus, answers
  };
}
function sendProgressRecord(record){
  if(!isEndpointConfigured()){ pendingRecords.push(record); return; }
  fetch(DATA_ENDPOINT, {
    method:'POST', mode:'no-cors',
    headers:{'Content-Type':'text/plain;charset=utf-8'},
    body: JSON.stringify(record)
  }).catch(()=>{ pendingRecords.push(record); });
}
function flushPendingRecords(){
  if(!isEndpointConfigured() || !pendingRecords.length) return;
  const toSend = pendingRecords; pendingRecords = [];
  toSend.forEach(r=> sendProgressRecord(r));
}
window.addEventListener('online', flushPendingRecords);
setInterval(flushPendingRecords, 20000);

function markActivityComplete(key, opts={}){
  const score = opts.score ?? null;
  const completionStatus = opts.completionStatus || 'completed';
  const prev = Progress.activities[key];
  const answers = opts.answers || '';
  if(prev && prev.completionStatus===completionStatus && prev.score===score) return;
  Progress.activities[key] = { status:completionStatus, score, completionStatus };
  sendProgressRecord(buildRecord(key, {score, completionStatus, answers}));
  updateTopbarBadge();
  saveCheckinState();
}
function sendGranularRecord(label, opts={}){
  sendProgressRecord(buildRecord(label, {score: opts.score ?? null, completionStatus: opts.completionStatus || 'completed'}));
}
function completedCount(){ return TRACKED_ACTIVITIES.filter(k => Progress.activities[k]).length; }
function updateTopbarBadge(){
  const elx = document.getElementById('studentBadge');
  if(!elx) return;
  if(!Progress.studentName){ elx.style.display='none'; return; }
  elx.style.display='';
  elx.innerHTML = `<b>${Progress.studentName}</b> · ${completedCount()}/${TRACKED_ACTIVITIES.length} done <button type="button" id="studentSwitchBtn" class="student-switch-btn" title="Not you? Check in again">Switch</button>`;
  const switchBtn = document.getElementById('studentSwitchBtn');
  if(switchBtn) switchBtn.addEventListener('click', resetCheckin);
}

/* ===================== RESUME IF THE PAGE RELOADS OR CLOSES =====================
   Saves check-in + current section to this browser only (localStorage), scoped to
   this unit, so an accidental reload/back/close picks up where you left off instead
   of showing the check-in gate again. Expires at midnight so it still asks a fresh
   check-in next class rather than skipping it forever on a shared computer. */
const CHECKIN_STORAGE_KEY = 'efc_u1_checkin';
function todayStr(){ return new Date().toISOString().slice(0,10); }
function saveCheckinState(){
  if(!Progress.studentId) return;
  try{
    localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify({
      studentId: Progress.studentId, firstName: Progress.firstName, lastName: Progress.lastName,
      studentName: Progress.studentName, date: Progress.date, startTime: Progress.startTime,
      activities: Progress.activities, current, unitState
    }));
  }catch(e){}
}
function clearCheckinState(){
  try{ localStorage.removeItem(CHECKIN_STORAGE_KEY); }catch(e){}
}
function restoreCheckinState(){
  let saved;
  try{ saved = JSON.parse(localStorage.getItem(CHECKIN_STORAGE_KEY)); }catch(e){ return false; }
  if(!saved || !saved.studentId || saved.date !== todayStr()) return false;
  Progress.studentId = saved.studentId;
  Progress.firstName = saved.firstName;
  Progress.lastName = saved.lastName;
  Progress.studentName = saved.studentName;
  Progress.date = saved.date;
  Progress.startTime = saved.startTime;
  Progress.activities = saved.activities || {};
  current = Math.max(0, Math.min(RENDERERS.length - 1, saved.current || 0));
  unitState = saved.unitState || {};
  return true;
}
function resetCheckin(){
  clearCheckinState();
  clearSharedIdentity();
  Progress.studentId=''; Progress.firstName=''; Progress.lastName=''; Progress.studentName='';
  Progress.date=''; Progress.startTime=''; Progress.activities={};
  unitState = {};
  current = 0;
  const gate = document.getElementById('checkinGate');
  const form = document.getElementById('checkinForm');
  form.reset();
  form.classList.remove('checked-in');
  document.getElementById('checkinConfirm').classList.remove('show');
  gate.style.display='';
  updateTopbarBadge();
  renderAll();
}

/* ===================== DEEP LINKS ===================== */
function applyDeepLinkAfterCheckin(){
  const params = new URLSearchParams(location.search);
  const sectionKey = params.get('section');
  if(!sectionKey) return;
  const idx = SECTION_META.findIndex(s => s.key === sectionKey);
  if(idx < 0) return;
  goTo(idx);
}

/* ===================== STUDENT CHECK-IN ===================== */
/* ===================== REMEMBER ME (cross-unit) =====================
   A student's ID/first/last name, remembered site-wide (not per-unit, no
   daily expiry) so they don't have to retype it on every unit they open.
   This only PREFILLS the check-in form -- it never skips or auto-submits
   the gate, so check-in stays an explicit action per the rule above. */
const HUB_IDENTITY_KEY = 'hub_student_identity';
function saveSharedIdentity(id, first, last){
  try{ localStorage.setItem(HUB_IDENTITY_KEY, JSON.stringify({studentId:id, firstName:first, lastName:last})); }catch(e){}
}
function getSharedIdentity(){
  try{
    const saved = JSON.parse(localStorage.getItem(HUB_IDENTITY_KEY));
    if(!saved || !saved.studentId) return null;
    return saved;
  }catch(e){ return null; }
}
function clearSharedIdentity(){
  try{ localStorage.removeItem(HUB_IDENTITY_KEY); }catch(e){}
}
function prefillCheckinFromMemory(){
  const saved = getSharedIdentity();
  if(!saved) return;
  const idEl = document.getElementById('ciId');
  const firstEl = document.getElementById('ciFirst');
  const lastEl = document.getElementById('ciLast');
  if(idEl && !idEl.value) idEl.value = saved.studentId;
  if(firstEl && !firstEl.value) firstEl.value = saved.firstName;
  if(lastEl && !lastEl.value) lastEl.value = saved.lastName;
}

function wireCheckin(){
  const gate = document.getElementById('checkinGate');
  const form = document.getElementById('checkinForm');
  const confirmEl = document.getElementById('checkinConfirm');
  prefillCheckinFromMemory();
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const id = document.getElementById('ciId').value.trim();
    const first = document.getElementById('ciFirst').value.trim();
    const last = document.getElementById('ciLast').value.trim();
    if(!id || !first || !last) return;
    const now = new Date();
    Progress.studentId = id;
    Progress.firstName = first;
    Progress.lastName = last;
    Progress.studentName = `${first} ${last}`;
    Progress.date = now.toISOString().slice(0,10);
    Progress.startTime = now.toISOString();
    sendProgressRecord(buildRecord('Check-In', {score:null, completionStatus:'checked-in'}));
    form.classList.add('checked-in');
    confirmEl.classList.add('show');
    updateTopbarBadge();
    saveCheckinState();
    saveSharedIdentity(id, first, last);
    applyDeepLinkAfterCheckin();
    setTimeout(()=>{ gate.style.display='none'; }, 900);
  });
}

/* ===================== VOICE ENGINE (TTS, for vocab/phrases) ===================== */
const VoiceEngine = (function(){
  let allVoices = [];
  let voiceA = null;
  let queue = [];
  let queueIndex = 0;
  let playing = false, paused = false;
  let onStateChange = ()=>{};

  const QUALITY_HINTS = ['natural','neural','premium','enhanced','online','wavenet','studio'];
  const FEMALE_HINTS = ['female','kate','serena','stephanie','sonia','libby','hazel','susan','victoria','amy','emma','joanna','samantha','ava','zoe','aria','jenny','flo','shelley','sandy','moira','karen','tessa'];
  const MALE_HINTS = ['male','daniel','arthur','george','ryan','thomas','oliver','guy','matthew','james','fred','alex','eddy','reed','rocko','albert','ralph','junior'];
  const NOVELTY_HINTS = ['grandma','grandpa','bad news','good news','bahh','bells','boing','bubbles','cellos','jester','organ','superstar','trinoids','whisper','wobble','zarvox'];

  function scoreVoice(v){
    const n = v.name.toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    let score = 0;
    if(lang.startsWith('en-us')) score += 6;
    else if(lang.startsWith('en')) score += 1;
    QUALITY_HINTS.forEach(h=>{ if(n.includes(h)) score += 4; });
    FEMALE_HINTS.forEach(f=>{ if(n.includes(f)) score += 3; });
    MALE_HINTS.forEach(m=>{ if(n.includes(m)) score -= 3; });
    NOVELTY_HINTS.forEach(x=>{ if(n.includes(x)) score -= 8; });
    if(n.includes('compact') || n.includes('espeak')) score -= 5;
    return score;
  }
  function refresh(){
    allVoices = window.speechSynthesis.getVoices() || [];
    const ranked = [...allVoices].sort((a,b)=> scoreVoice(b)-scoreVoice(a));
    voiceA = ranked[0] || allVoices[0] || null;
    onStateChange();
  }
  if('speechSynthesis' in window){
    window.speechSynthesis.onvoiceschanged = refresh;
    refresh();
  }
  function splitSentences(text){
    return text.replace(/([.!?])\s+/g,'$1|').split('|').map(s=>s.trim()).filter(Boolean);
  }
  function makeUtterance(text, opts){
    opts = opts || {};
    const u = new SpeechSynthesisUtterance(text);
    if(voiceA) u.voice = voiceA;
    u.lang = 'en-US'; u.rate = opts.rate || 0.95; u.pitch = opts.pitch || 0.98;
    return u;
  }
  function playNext(){
    if(queueIndex >= queue.length){ playing=false; paused=false; onStateChange(); return; }
    const item = queue[queueIndex];
    const sentences = splitSentences(item.text);
    let sIdx = 0;
    function playSentence(){
      if(sIdx >= sentences.length){ queueIndex++; setTimeout(playNext, 420); return; }
      const u = makeUtterance(sentences[sIdx], item.opts);
      u.onend = ()=>{ sIdx++; setTimeout(playSentence, 160); };
      window.speechSynthesis.speak(u);
    }
    playSentence();
  }
  return {
    isPlaying(){ return playing; },
    onChange(fn){ onStateChange = fn; },
    speakLine(text, opts){
      this.stop();
      queue = [{text, opts}];
      queueIndex = 0; playing = true; paused = false; onStateChange();
      playNext();
    },
    stop(){ window.speechSynthesis.cancel(); playing=false; paused=false; queue=[]; queueIndex=0; onStateChange(); }
  };
})();
function speak(text, opts){
  if(!('speechSynthesis' in window)) { alert('Text-to-speech is not supported in this browser.'); return; }
  VoiceEngine.speakLine(text, opts);
}

function stopSpeech(){ if('speechSynthesis' in window) VoiceEngine.stop(); }

/* ===================== UNIT 1 HELPERS ===================== */
function esc(s){
  return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function sayBtn(text, pitch){
  return `<button type="button" class="say-btn" data-say="${esc(text)}"${pitch ? ` data-pitch="${pitch}"` : ''} aria-label="Hear: ${esc(text)}">${icon('headphones',{size:16})}<span>Hear it</span></button>`;
}
function wireSay(){
  document.querySelectorAll('#app [data-say]').forEach(b=>{
    b.addEventListener('click', ()=> speak(b.dataset.say, b.dataset.pitch ? {pitch:+b.dataset.pitch} : {}));
  });
}
function getS(k, def){ return (unitState[k] === undefined) ? def : unitState[k]; }
function setS(k, v){ unitState[k] = v; saveCheckinState(); }
function fmtTime(t){ return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`; }
let timerHandle = null;
function runTimer(el, seconds, onDone){
  if(timerHandle) clearInterval(timerHandle);
  let t = seconds;
  el.textContent = fmtTime(t);
  timerHandle = setInterval(()=>{
    t--; el.textContent = fmtTime(Math.max(t,0));
    if(t <= 0){ clearInterval(timerHandle); timerHandle = null; if(onDone) onDone(); }
  }, 1000);
}
function stopTimer(){ if(timerHandle){ clearInterval(timerHandle); timerHandle = null; } }
function stepsList(steps){ return `<ol class="u1-steps">${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`; }
function chipRow(items){
  return `<div class="u1-chips">${items.map(t=>`<span class="u1-chip">${esc(t)}${sayBtn(t.replace(/___/g,'...').replace(/\s+\.\.\./,' '))}</span>`).join('')}</div>`;
}

/* ===================== SECTION RENDERERS =====================
   Each part is a row of small screens ("steps"), shown one at a time, like the
   classroom slides. .u1-step = a lesson step. .u1-more = optional practice,
   opened only with the "More practice" button. setupSteps() runs them. */
const imgSrc = f => IMG + f;
const vocabByKey = k => VOCAB.find(v => v.key === k).items;
/* Each student screen uses the title of its classroom slide, and shows the same
   slide number (present.js gives it), so students can match the board. */
function partHead(n, title){ return `<div class="u1-parthead"><span>${efcPartName(n)}</span><h2 class="section-title u1-sr">${title}</h2></div>`; }
function screen(cls, title, body, hint, board){
  return `<section class="u1-step${cls}" data-slide="${efcSlideNo(board || title) || ''}" hidden><h3 class="u1-step-title">${esc(title)}</h3>${hint ? `<p class="u1-step-hint">${hint}</p>` : ''}${body}</section>`;
}
function step(title, body, hint, board){ return screen('', title, body, hint, board); }
function more(title, body, board){ return screen(' u1-more', title, body, 'Optional practice.', board); }
function lookUp(line){ return `<p class="u1-huge">Look at the board.</p>${line ? `<p class="u1-note">${esc(line)}</p>` : ''}`; }
function sayChips(items){ return `<div class="u1-saychips">${items.map(w=>`<button type="button" class="u1-saychip" data-say="${esc(w)}">${esc(w)}</button>`).join('')}</div>`; }
function picCard(item, attrs){
  return `<button type="button" class="u1-pic" ${attrs || ''}><img src="${imgSrc(item.img)}" alt="" loading="lazy"><span class="u1-pic-word">${esc(item.word)}</span></button>`;
}
function choiceList(attr, options){ return `<div class="choices" ${attr}>${options.map((o,i)=>`<button type="button" class="choice-btn" data-v="${i}"><span class="letter">${'ABC'[i]}</span> ${esc(o)}</button>`).join('')}</div>`; }

function renderCover(){
  return `
  <div class="cover u1-cover">
    <h1>Hello! <span>Nice to meet you.</span></h1>
    <img class="section-hero-photo" src="../../../assets/images/efc-u1-cover.jpg" alt="Two friendly university students waving hello to each other on campus">
    <div class="cover-objectives">
      <b>Today you can:</b>
      <ul>${LESSON_OBJECTIVES.map(o=>`<li>${esc(o)}</li>`).join('')}</ul>
    </div>
    <button class="startbtn" onclick="goNext()">Start →</button>
  </div>`;
}

/* ===== Part 1: English Feud ===== */
/* The game happens in the room (see the classroom slides). The phone page shows
   the rules, then one tap after the game marks the part as done. */
function renderS1(){
  const done = getS('feudDone', false);
  return partHead(1,'English Feud') +
    screen(' u1-logoscreen', 'English Feud', `<div class="feud-logo small"><span>English</span><span>Feud</span></div><p class="u1-note">${esc(FEUD.tagline)}</p>`) +
    step('Step 1: Make 5 teams', stepsList(FEUD.teamSteps)) +
    step('Step 2: Pick a mystery letter', stepsList(FEUD.letterSteps)) +
    step('Step 3: Think with your team', `${stepsList(FEUD.thinkSteps)}<div class="u1-chips">${FEUD.topics.map(t=>`<span class="u1-chip">${esc(t)}</span>`).join('')}</div>`) +
    step('Step 4: The word battle', `${stepsList(FEUD.battleSteps)}${sayChips(FEUD.example.words)}`) +
    step('Word battle!', lookUp('Put your phone away.')) +
    step('Scoreboard', `${lookUp('Tap the button when the game is over.')}<button type="button" class="startbtn" id="feudDone" aria-pressed="${done}">${done ? 'Done! Good game.' : 'We played the game'}</button>`) +
    more('Hello Mingle', `${stepsList(MINGLE.steps)}${chipRow(MINGLE.helpers)}<div class="u1-timer-row"><button class="reveal-btn" id="mgTimerBtn">Start 3-minute timer</button><span class="u1-timer" id="mgTimer">3:00</span></div>`);
}
function wireS1(){
  wireSay();
  const fd = document.getElementById('feudDone');
  fd.addEventListener('click', ()=>{ setS('feudDone', true); fd.textContent = 'Done! Good game.'; fd.setAttribute('aria-pressed','true'); markActivityComplete('s1', {completionStatus:'completed'}); });
  const btn = document.getElementById('mgTimerBtn'), t = document.getElementById('mgTimer');
  btn.addEventListener('click', ()=>{ btn.disabled = true; runTimer(t, 180, ()=>{ btn.disabled = false; speak('Time is up! Please sit down.'); }); });
}

/* ===== Part 2: Point & Say ===== */
function renderS2(){
  const groups = VOCAB.map((v,i)=> step(v.title, `<div class="u1-grid" data-group="${i}">${v.items.map((it,k)=>picCard(it, `data-k="${k}"`)).join('')}</div><div class="u1-bigsay" aria-live="polite">Tap a picture.</div>`, 'Tap. Listen. Say it.')).join('');
  const mixed = VOCAB.map((v,i)=>({i, k:(i + 1) % v.items.length}));
  const times = GREETINGS_BY_TIME.map(g=>`<div class="u1-card"><img class="u1-card-photo" src="${imgSrc(g.img)}" alt="${esc(g.alt)}" loading="lazy"><div class="u1-card-main">${esc(g.say)}</div><div class="u1-card-sub">${esc(g.when)}</div>${sayBtn(g.say)}</div>`).join('');
  const quiz = TIME_QUIZ.map((q,i)=>`<div class="sit-card"><p class="u1-q">What do you say at ${esc(q.time)}?</p>${choiceList(`data-tq="${i}"`, q.options)}</div>`).join('');
  return partHead(2,'Point &amp; Say') + groups +
    step('Partner game: Point & Say', `${stepsList(POINT_AND_SAY.steps)}<div class="u1-grid hide-words" data-mixed>${mixed.map((m,n)=>picCard(VOCAB[m.i].items[m.k], `data-g="${m.i}" data-k="${m.k}" aria-label="Picture ${n+1}"`)).join('')}</div><div class="u1-bigsay" aria-live="polite">Say it. Then tap to check.</div>`) +
    step(HOW_ARE_YOU.ask, `<div class="u1-ask">${esc(HOW_ARE_YOU.ask)} ${sayBtn(HOW_ARE_YOU.ask)}</div>${chipRow(HOW_ARE_YOU.answers)}<div class="u1-ask">${esc(HOW_ARE_YOU.back)} ${sayBtn(HOW_ARE_YOU.back)}</div>`, 'Ask and answer with a partner.') +
    more('What time is it?', `<div class="u1-cards">${times}</div><div class="rule-box"><b>Tip</b><p style="margin:8px 0 0;">${esc(GREETING_TIP)}</p></div>${quiz}`);
}
function wireS2(){
  wireSay();
  const seen = new Set(getS('vocabSeen', []));
  document.querySelectorAll('#app .u1-grid').forEach(grid=> grid.addEventListener('click', e=>{
    const b = e.target.closest('[data-k]'); if(!b) return;
    const gi = b.dataset.g !== undefined ? +b.dataset.g : +grid.dataset.group;
    const it = VOCAB[gi].items[+b.dataset.k];
    b.classList.add('open'); grid.nextElementSibling.textContent = it.say; speak(it.say);
    if(grid.dataset.group !== undefined){
      seen.add(VOCAB[gi].key); setS('vocabSeen', [...seen]);
      if(seen.size >= VOCAB.length) markActivityComplete('s2', {score:`${seen.size}/${VOCAB.length}`});
    }
  }));
  const quizDone = new Set();
  document.querySelectorAll('#app [data-tq]').forEach(q=> q.addEventListener('click', e=>{
    const btn = e.target.closest('.choice-btn'), i = +q.dataset.tq; if(!btn || quizDone.has(i)) return;
    quizDone.add(i);
    const ok = +btn.dataset.v === TIME_QUIZ[i].correct;
    btn.classList.add(ok ? 'correct' : 'wrong'); if(!ok) q.children[TIME_QUIZ[i].correct].classList.add('correct');
    speak(TIME_QUIZ[i].options[TIME_QUIZ[i].correct]);
  }));
}

/* ===== Part 3: Listening ===== */
function optionCard(o){
  const lines = [];
  if(o.from) lines.push(`From: ${esc(o.from)}`);
  if(o.study) lines.push(`Studies: ${esc(o.study)}`);
  if(o.fact) lines.push(`Fun fact: ${esc(o.fact)}`);
  return `<span class="u1-pick-name">${esc(o.name)}</span>${lines.map(l=>`<span class="u1-pick-line">${l}</span>`).join('')}`;
}
function highlightKeys(text, keys){
  let out = esc(text);
  keys.forEach(k=>{ out = out.split(esc(k)).join(`<mark>${esc(k)}</mark>`); });
  return out;
}
function scriptHtml(lines){ return lines.map(l=>`<p><b>${esc(l.who)}:</b> ${esc(l.say)}</p>`).join(''); }
function renderS3(){
  const play = (big) => `<button type="button" class="${big ? 'startbtn u1-play u1-bigplay' : 'reveal-btn u1-again'}" data-friend>${icon('play',{size: big ? 22 : 16})} <span>${big ? 'Play' : 'Listen again'}</span></button>`;
  return partHead(3,'Listening') +
    step('Meet My Friend', `<img class="u1-hero" src="${imgSrc(ART+'meet.svg')}" alt="A handshake">${stepsList(['Listen 1: Who are they?','Listen 2: Find the answers.'])}`, esc(MEET_FRIEND.intro)) +
    step('Listen two times', `${play(true)}<p class="u1-count" id="mfCount" aria-live="polite"></p><audio id="mfAudio" preload="auto" src="${MEET_FRIEND.audio}"></audio>`) +
    MEET_FRIEND.questions.map((q,i)=> step(`Question ${i+1}`, `<p class="u1-bigq">${esc(q.q)}</p>${choiceList(`data-mf="${i}"`, q.options)}${play(false)}`)).join('') +
    step('Read and listen', `<div class="u1-score" id="mfScore">Answer the 5 questions first.</div><div id="mfScript" class="u1-transcript" style="display:none;">${scriptHtml(MEET_FRIEND.lines)}${play(false)}</div>`) +
    WHO_TALKING.map((r,i)=> step(`Who’s talking? ${i+1}`, `<div data-wt="${i}"><button type="button" class="startbtn u1-play u1-bigplay" data-play="${i}">${icon('play',{size:22})} Listen</button>
      <div class="u1-picks" data-picks="${i}">${r.options.map((o,oi)=>`<button type="button" class="u1-pick" data-v="${oi}">${optionCard(o)}</button>`).join('')}</div><div class="feedback u1-msg"></div></div>`, 'Choose the right card.')).join('') +
    more('Kate asks questions', `<audio controls preload="none" src="${MEET_FRIEND.moreAudio}"></audio><div class="u1-transcript">${scriptHtml(MEET_FRIEND.moreLines)}</div>`);
}
function wireS3(){
  const audio = document.getElementById('mfAudio'), count = document.getElementById('mfCount');
  let plays = getS('mfPlays', 0);
  const updPlays = ()=>{ count.textContent = plays === 0 ? 'Listen two times.' : plays === 1 ? 'Good. Now listen one more time.' : `You listened ${plays} times.`; };
  document.querySelectorAll('#app [data-friend]').forEach(b=> b.addEventListener('click', ()=>{ stopSpeech(); audio.currentTime = 0; audio.play().catch(()=>{ count.textContent = 'The sound did not play. Tap again.'; }); }));
  audio.addEventListener('ended', ()=>{ plays++; setS('mfPlays', plays); updPlays(); });
  updPlays();
  const mfDone = new Set(), wtDone = new Set(); let mfScore = 0, wtScore = 0;
  function finish(){
    if(mfDone.size >= MEET_FRIEND.questions.length && wtDone.size >= WHO_TALKING.length){
      markActivityComplete('s3', {score:`Friend ${mfScore}/${MEET_FRIEND.questions.length} | Talking ${wtScore}/${WHO_TALKING.length}`});
    }
  }
  document.querySelectorAll('#app [data-mf]').forEach(box=> box.addEventListener('click', e=>{
    const btn = e.target.closest('.choice-btn'), i = +box.dataset.mf; if(!btn || mfDone.has(i)) return;
    mfDone.add(i);
    const q = MEET_FRIEND.questions[i], ok = +btn.dataset.v === q.correct;
    if(ok) mfScore++;
    btn.classList.add(ok ? 'correct' : 'wrong'); if(!ok) box.children[q.correct].classList.add('correct');
    if(mfDone.size >= MEET_FRIEND.questions.length){
      document.getElementById('mfScore').textContent = `Your score: ${mfScore} / ${MEET_FRIEND.questions.length}`;
      document.getElementById('mfScript').style.display = ''; finish();
    }
  }));
  WHO_TALKING.forEach((r,i)=>{
    const round = document.querySelector(`[data-wt="${i}"]`);
    round.querySelector('[data-play]').addEventListener('click', ()=>{ audio.pause(); speak(r.say, {pitch:r.pitch}); });
    const picks = round.querySelector('[data-picks]'), msg = round.querySelector('.u1-msg');
    picks.addEventListener('click', e=>{
      const btn = e.target.closest('.u1-pick'); if(!btn || wtDone.has(i)) return;
      wtDone.add(i);
      const ok = +btn.dataset.v === r.correct;
      if(ok) wtScore++;
      btn.classList.add(ok ? 'correct' : 'wrong'); if(!ok) picks.children[r.correct].classList.add('correct');
      msg.className = 'feedback show ' + (ok ? 'good' : 'meh');
      msg.innerHTML = `${ok ? 'Yes!' : 'Not this time.'}<br><span class="u1-script">${highlightKeys(r.say, r.key)}</span>`;
      if(wtDone.size >= WHO_TALKING.length) finish();
    });
  });
}

/* ===== Part 4: Build Your Introduction ===== */
function myAnswers(){ return getS('mine', {greet:'morning', name:'', from:'', study:'', like:''}); }
function mySentences(my, blank){
  const b = blank || '___';
  return [`Hello! Good ${my.greet || 'morning'}!`, `My name is ${my.name || b}.`, `I am from ${my.from || b}.`, `I study ${my.study || b}.`, `In my free time, I like ${my.like || b}.`, 'Nice to meet you!'];
}
function textBox(key, label){ return `<input type="text" class="u1-input u1-biginput" data-my="${key}" value="${esc(myAnswers()[key] || '')}" maxlength="30" placeholder="${key === 'name' ? 'Type your name' : 'Or type your word'}" aria-label="${esc(label)}" autocomplete="off">`; }
function pickStep(key, group, question){
  const f = FRAMES.find(x => x.key === key);
  return step(question, `<div class="u1-bigframe">${esc(f.frame)}</div><div class="u1-opts">${vocabByKey(group).map(it=>`<button type="button" class="u1-opt u1-opt-pic" data-set="${key}" data-val="${esc(it.word)}"><img src="${imgSrc(it.img)}" alt=""><span>${esc(it.word)}</span></button>`).join('')}</div>${textBox(key, question)}`, 'Tap a picture or type.');
}
const FACT_VERB = {'I have ...':'have', 'I can ...':'can', 'I like ...':'like', 'I live ...':'live'};
function renderS4(){
  const build = BUILD_IT.map((b,i)=>`
    <div class="u1-build" id="bi${i}"${i ? ' hidden' : ''}>
      <p class="u1-count">Sentence ${i+1} of ${BUILD_IT.length}</p>
      <div class="u1-line" aria-live="polite"></div>
      <div class="u1-pool">${[...b.words].reverse().map(w=>`<button type="button" class="u1-word" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
      <div class="feedback u1-msg"></div>
      <div class="u1-build-actions"><button type="button" class="reveal-btn u1-undo">Start again</button>${i < BUILD_IT.length - 1 ? '<button type="button" class="startbtn u1-nextword" hidden>Next sentence →</button>' : ''}</div>
    </div>`).join('');
  const contr = SOUND_TIPS.contractions.map(c=>`<div class="u1-contr"><span>${esc(c.full)}</span><b>→</b><span class="u1-short">${esc(c.short)}</span>${sayBtn(c.short)}</div>`).join('');
  const into = SOUND_TIPS.intonation.map(t=>`<div class="u1-into"><span class="u1-into-text">${esc(t.text)}</span><span class="u1-arrow ${t.arrow}">${t.arrow==='up' ? '↗' : '↘'}</span><span class="u1-into-note">${esc(t.note)}</span>${sayBtn(t.text)}</div>`).join('');
  const bank = WORD_BANK.map(g=>`<div class="u1-bank-group"><div class="u1-bank-title">${esc(g.group)}</div><div class="u1-bank-items">${g.items.map(it=>`<button type="button" class="u1-bank-chip" data-g="${esc(g.group)}" data-it="${esc(it)}">${esc(it)}</button>`).join('')}</div></div>`).join('');
  const facts = getS('facts', ['','','']), falseIdx = getS('falseIdx', '');
  return partHead(4,'Build Your Introduction') +
    step('Listen and repeat', `${MODEL_INTRO.map((l,n)=>`<div class="u1-frame"><span class="u1-num">${n+1}</span><span class="u1-frame-text">${esc(l)}</span>${sayBtn(l)}</div>`).join('')}<button type="button" class="reveal-btn" data-say="${esc(MODEL_INTRO.join(' '))}">Hear all</button>`) +
    step('Build your introduction', `<div class="u1-bigframe">${esc(FRAMES[0].frame)}</div><div class="u1-opts">${FRAMES[0].choices.map(c=>`<button type="button" class="u1-opt" data-set="greet" data-val="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="u1-bigframe">${esc(FRAMES[1].frame)}</div>${textBox('name','My name is')}`) +
    pickStep('from','hometowns','I am from ___.') +
    pickStep('study','majors','I study ___.') +
    pickStep('like','hobbies','In my free time, I like ___.') +
    step('Your turn', `<div class="u1-mycard" id="myCard" aria-live="polite"></div><button type="button" class="reveal-btn" id="hearMine">Hear it</button>`, 'Say it to your partner two times.') +
    step('Key words only', `<div class="u1-keys">${KEYWORDS.map(k=>`<span>${esc(k)}</span>`).join('')}</div>`, 'Say your introduction.') +
    step('Try with no paper', `<div class="u1-nopaper" id="noPaper">Say it to your partner.</div><div class="u1-timer-row"><button class="reveal-btn" id="npBtn">Start 30 seconds</button><span class="u1-timer" id="npTimer">0:30</span></div><button type="button" class="startbtn" id="s4done">I said it to my partner →</button>`, 'It is OK to look if you need help.') +
    more('Challenge', `<div class="u1-bigframe">${esc(BECAUSE.frame)}</div>${chipRow(BECAUSE.words)}<p class="u1-live">${esc(BECAUSE.say)} ${sayBtn(BECAUSE.say)}</p>`) +
    more('Put the words in order', build) +
    more('Say why', `<div class="u1-bigframe">${esc(BECAUSE.frame)}</div>${chipRow(BECAUSE.words)}<p class="u1-live">${esc(BECAUSE.say)} ${sayBtn(BECAUSE.say)}</p>`) +
    more('Fun facts', `<div class="u1-bigframe">${esc(FUN_FACT_FRAME)}</div><div class="u1-bank">${bank}</div><div class="u1-output" id="factOut" aria-live="polite">Tap a word above.</div>`) +
    more('Game: True or False?', `${stepsList(TRUE_FALSE_GAME.steps)}${[0,1,2].map(i=>`<div class="u1-factrow"><span class="u1-factnum">${i+1}</span><input type="text" class="u1-input u1-fact" data-fact="${i}" value="${esc(facts[i])}" maxlength="60" placeholder="I have a cat." aria-label="Fact ${i+1}" autocomplete="off"><label class="u1-false"><input type="radio" name="falseOne" value="${i}"${String(falseIdx)===String(i) ? ' checked' : ''}> false</label></div>`).join('')}${chipRow(TRUE_FALSE_GAME.guessFrames)}`) +
    more('Sound tips', `<div class="u1-tip"><b>Short forms</b><p>${esc(SOUND_TIPS.contractionNote)}</p>${contr}</div><div class="u1-tip"><b>Important words</b><p>${esc(SOUND_TIPS.stress.note)}</p><div class="u1-stress">My <b>NAME</b> is Mai. ${sayBtn(SOUND_TIPS.stress.text)}</div></div><div class="u1-tip"><b>Up or down?</b>${into}</div>`) +
    more('Echo Race', stepsList(ECHO_RACE.steps));
}
function wireS4(){
  wireSay();
  function updMine(){
    const card = document.getElementById('myCard');
    const my = myAnswers();
    const pics = [['hometowns','from'],['majors','study'],['hobbies','like']].map(([g,k])=> vocabByKey(g).find(it => it.word === my[k])).filter(Boolean);
    card.innerHTML = `<div class="u1-mycard-pics">${pics.map(p=>`<img src="${imgSrc(p.img)}" alt="">`).join('')}</div><ol>${mySentences(my).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`;
    document.querySelectorAll('#app [data-set]').forEach(b=> b.classList.toggle('sel', my[b.dataset.set] === b.dataset.val));
  }
  document.querySelectorAll('#app [data-set]').forEach(b=> b.addEventListener('click', ()=>{
    const my = myAnswers(); my[b.dataset.set] = b.dataset.val; setS('mine', my);
    const input = document.querySelector(`#app [data-my="${b.dataset.set}"]`); if(input) input.value = b.dataset.val;
    updMine();
  }));
  document.querySelectorAll('#app [data-my]').forEach(inp=> inp.addEventListener('input', ()=>{ const my = myAnswers(); my[inp.dataset.my] = inp.value; setS('mine', my); updMine(); }));
  document.getElementById('hearMine').addEventListener('click', ()=> speak(mySentences(myAnswers(), 'blank').join(' ')));
  updMine();
  const np = document.getElementById('npBtn');
  np.addEventListener('click', ()=>{
    np.disabled = true; document.getElementById('noPaper').textContent = 'Say it now!';
    runTimer(document.getElementById('npTimer'), 30, ()=>{ np.disabled = false; document.getElementById('noPaper').textContent = 'Great! Time is up.'; speak('Time is up. Great job!'); });
  });
  document.getElementById('s4done').addEventListener('click', ()=>{ markActivityComplete('s4', {completionStatus:'completed'}); goNext(); });
  BUILD_IT.forEach((b,i)=>{
    const box = document.getElementById('bi'+i);
    const line = box.querySelector('.u1-line'), msg = box.querySelector('.u1-msg'), buttons = [...box.querySelectorAll('.u1-word')], nx = box.querySelector('.u1-nextword');
    let picked = [];
    buttons.forEach(btn=> btn.addEventListener('click', ()=>{
      if(btn.disabled) return;
      btn.disabled = true; picked.push(btn.dataset.w); line.textContent = picked.join(' ');
      if(picked.length === b.words.length){
        const ok = picked.join(' ') === b.answer;
        line.classList.add(ok ? 'ok' : 'no');
        msg.className = 'feedback show ' + (ok ? 'good' : 'meh');
        msg.textContent = ok ? 'Yes! Now say it.' : 'Not yet. Tap "Start again".';
        if(ok){ speak(b.answer); if(nx) nx.hidden = false; }
      }
    }));
    box.querySelector('.u1-undo').addEventListener('click', ()=>{ picked = []; line.textContent = ''; msg.className = 'feedback'; msg.textContent = ''; line.classList.remove('ok','no'); buttons.forEach(x=> x.disabled = false); });
    if(nx) nx.addEventListener('click', ()=>{ box.hidden = true; document.getElementById('bi'+(i+1)).hidden = false; });
  });
  const out = document.getElementById('factOut');
  document.querySelectorAll('#app .u1-bank-chip').forEach(c=> c.addEventListener('click', ()=>{ const s = `A fun fact about me: I ${FACT_VERB[c.dataset.g]} ${c.dataset.it}.`; out.textContent = s; speak(s); }));
  document.querySelectorAll('#app [data-fact]').forEach(inp=> inp.addEventListener('input', ()=>{ const f = getS('facts', ['','','']); f[+inp.dataset.fact] = inp.value; setS('facts', f); }));
  document.querySelectorAll('#app input[name="falseOne"]').forEach(r=> r.addEventListener('change', ()=> setS('falseIdx', r.value)));
}

/* ===== Part 5: Introduction Card Challenge ===== */
function renderS5(){
  const lines = CARD_GAME.practice.lines, order = [3,5,1,4,0,2];
  return partHead(5,'Card Challenge') +
    step('Card Challenge', `${stepsList(CARD_GAME.steps)}<div class="rule-box">${esc(CARD_GAME.checker)}</div>`) +
    step('Watch first: put the cards in order', `<div class="u1-seq-head"><img src="${imgSrc(CARD_GAME.practice.face)}" alt="Mina"><ol class="u1-seq" id="seq" aria-live="polite"></ol></div>
      <div class="u1-seq-pool" id="seqPool">${order.map((i,n)=>`<button type="button" class="u1-colorcard c${n}" data-i="${i}">${esc(lines[i])}</button>`).join('')}</div>
      <div class="feedback" id="seqMsg"></div><button type="button" class="reveal-btn" id="seqAgain">Start again</button>`, 'Tap the cards in the right order.') +
    step('Play!', `${chipRow(CARD_GAME.helpers)}<div class="u1-timer-row"><button class="reveal-btn" id="cgTimerBtn">Start 8-minute timer</button><span class="u1-timer" id="cgTimer">8:00</span></div><button type="button" class="startbtn" id="s5done">We played the card game →</button>`, 'You can say:');
}
function wireS5(){
  wireSay();
  const lines = CARD_GAME.practice.lines, seq = document.getElementById('seq'), pool = document.getElementById('seqPool'), msg = document.getElementById('seqMsg');
  let next = 0;
  pool.addEventListener('click', e=>{
    const b = e.target.closest('[data-i]'); if(!b || b.disabled) return;
    if(+b.dataset.i === next){
      b.disabled = true; b.hidden = true; seq.innerHTML += `<li>${esc(lines[next])}</li>`; speak(lines[next]); next++;
      msg.className = 'feedback show good'; msg.textContent = next === lines.length ? 'Great! Now say the introduction.' : 'Yes! What is next?';
    } else { msg.className = 'feedback show meh'; msg.textContent = 'Not yet. Try a different card.'; }
  });
  document.getElementById('seqAgain').addEventListener('click', ()=>{ next = 0; seq.innerHTML = ''; msg.className = 'feedback'; pool.querySelectorAll('button').forEach(b=>{ b.disabled = false; b.hidden = false; }); });
  const btn = document.getElementById('cgTimerBtn'), t = document.getElementById('cgTimer');
  btn.addEventListener('click', ()=>{ btn.disabled = true; runTimer(t, 480, ()=>{ btn.disabled = false; speak('Time is up! Please sit down.'); }); });
  document.getElementById('s5done').addEventListener('click', ()=>{ markActivityComplete('s5', {completionStatus:'completed'}); goNext(); });
}

/* ===== Part 6: Meet Your Classmates ===== */
function guideHtml(mode){
  if(mode === 'hide') return '<p class="u1-guide-hidden">Words are hidden. You can do it!</p>';
  return CONVERSATION.map(l=>`<div class="u1-talk ${l.who === 'B' ? 'b' : l.who === 'A' ? 'a' : 'both'}"><span class="u1-who">${l.who}</span><span class="u1-talk-text">${esc(mode === 'keys' ? l.key : l.say)}</span></div>`).join('');
}
function renderS6(){
  const keys = getS('selfKeys', {}), met = getS('met', [{},{},{},{}]);
  const meet = met.map((m,i)=> step('Meet 4 classmates', `
    <div class="u1-guide-btns" role="group" aria-label="How many words to show"><button type="button" data-mode="all">All words</button><button type="button" data-mode="keys">Key words</button><button type="button" data-mode="hide">Hide</button></div>
    <div class="u1-guidebox"></div>
    <div class="u1-metrow">${PARTNER_FIELDS.map(f=>`<label>${esc(f.label)}<input type="text" class="u1-input" data-met="${i}" data-field="${f.key}" value="${esc(m[f.key] || '')}" maxlength="30" autocomplete="off"></label>`).join('')}</div>`, `Classmate ${i+1} of ${met.length}. Talk. Then write.`)).join('');
  return partHead(6,'Meet Your Classmates') +
    step('Meet Your Classmates', stepsList(MEET.steps)) +
    step('Watch and listen', `<div class="u1-model">${guideHtml('all')}</div><button type="button" class="reveal-btn" data-say="${esc(CONVERSATION.map(l=>l.say.replace(/___/g,'blank')).join(' '))}">Hear it</button>`) + meet +
    step(INTRODUCE_SELF.title, `${stepsList(INTRODUCE_SELF.steps)}<div id="keyBox"><div class="u1-form">${SELF_KEYWORDS.map(f=>`<label>${esc(f.label)} <input type="text" class="u1-input" data-key-field="${f.key}" value="${esc(keys[f.key] || '')}" maxlength="30" placeholder="${esc(f.ph)}" autocomplete="off"></label>`).join('')}</div></div><button type="button" class="reveal-btn" id="hideKeys">Hide my key words (round 2)</button>`) +
    step('Partner checklist', `${CRITERIA.map((c,i)=>`<div class="checklist-row" data-pc="${i}"><div class="checklist-box">✓</div><div class="checklist-lbl">${esc(c)}</div></div>`).join('')}<div class="u1-score" id="pcScore"></div><button type="button" class="startbtn" id="s6done">We finished the task →</button>`, 'A classmate listens. Check what you did.', INTRODUCE_SELF.title) +
    more('Can you say more?', stepsList(MEET.more)) +
    more('Find Someone Who', `<p class="u1-step-hint">${esc(FIND_SOMEONE.intro)}</p><div class="u1-qalist">${FIND_SOMEONE.questions.map(q=>`<div class="u1-qa"><div class="u1-qa-q">${esc(q.q)} ${sayBtn(q.q)}</div><div class="u1-qa-a"><span>${esc(q.yes)}</span>${sayBtn(q.yes)}<span>${esc(q.no)}</span>${sayBtn(q.no)}</div></div>`).join('')}</div><div class="rule-box"><b>Rule</b><p style="margin:8px 0 0;">${esc(FIND_SOMEONE.rule)}</p></div>`);
}
function wireS6(){
  wireSay();
  function guide(mode){
    setS('guideMode', mode);
    document.querySelectorAll('#app .u1-guidebox').forEach(box=> box.innerHTML = guideHtml(mode));
    document.querySelectorAll('#app [data-mode]').forEach(b=>{ b.classList.toggle('active', b.dataset.mode === mode); b.setAttribute('aria-pressed', b.dataset.mode === mode); });
  }
  document.querySelectorAll('#app [data-mode]').forEach(b=> b.addEventListener('click', ()=> guide(b.dataset.mode)));
  guide(getS('guideMode', 'all'));
  const met = getS('met', [{},{},{},{}]);
  const metCount = ()=> met.filter(m => (m.name || '').trim() && ((m.from || '').trim() || (m.study || '').trim())).length;
  document.querySelectorAll('#app [data-met]').forEach(inp=> inp.addEventListener('input', ()=>{ met[+inp.dataset.met][inp.dataset.field] = inp.value; setS('met', met); }));
  document.querySelectorAll('#app [data-key-field]').forEach(inp=> inp.addEventListener('input', ()=>{ const k = getS('selfKeys', {}); k[inp.dataset.keyField] = inp.value; setS('selfKeys', k); }));
  const hk = document.getElementById('hideKeys'), kb = document.getElementById('keyBox');
  hk.addEventListener('click', ()=>{ const hide = kb.style.display !== 'none'; kb.style.display = hide ? 'none' : ''; hk.textContent = hide ? 'Show my key words' : 'Hide my key words (round 2)'; });
  const checked = new Set(getS('peer', [])), score = document.getElementById('pcScore');
  const upd = ()=>{ score.textContent = `${checked.size} / ${CRITERIA.length}`; };
  document.querySelectorAll('#app [data-pc]').forEach(row=>{
    if(checked.has(row.dataset.pc)) row.classList.add('checked');
    row.setAttribute('role','checkbox'); row.tabIndex = 0; row.setAttribute('aria-checked', checked.has(row.dataset.pc));
    const flip = ()=>{ row.classList.toggle('checked'); const on = row.classList.contains('checked'); row.setAttribute('aria-checked', on); if(on) checked.add(row.dataset.pc); else checked.delete(row.dataset.pc); setS('peer', [...checked]); upd(); };
    row.addEventListener('click', flip);
    row.addEventListener('keydown', e=>{ if(e.key===' ' || e.key==='Enter'){ e.preventDefault(); flip(); } });
  });
  upd();
  /* Only the number of classmates is recorded, never their names. */
  document.getElementById('s6done').addEventListener('click', ()=>{ markActivityComplete('s6', {score:`Classmates ${metCount()}/4 | Checklist ${checked.size}/${CRITERIA.length}`}); goNext(); });
}

/* ===== Part 7: Self-Check ===== */
function renderS7(){
  const saved = getS('can', {});
  const rows = CRITERIA.map((c,i)=>`<div class="rubric-row"><div><div class="lbl">${esc(c)}</div></div><div class="rate" data-can="${i}">${SCALE.map(s=>`<button type="button" data-pts="${s.v}" class="${saved[i]===s.v ? 'sel' : ''}">${esc(s.label)}</button>`).join('')}</div></div>`).join('');
  return partHead(7,'Self-Check') +
    step('Check yourself', `${rows}<div class="u1-score" id="canTotal"></div><div class="feedback" id="canMsg"></div>`, 'Be honest. Choose one for each sentence.') +
    more('Practice at home', `<p class="u1-step-hint">${esc(EXTRA.note)}</p><a class="startbtn u1-extra-link" href="${EXTRA.href}" target="_blank" rel="noopener">${esc(EXTRA.label)} →</a>`);
}
function wireS7(){
  const saved = getS('can', {});
  function upd(){
    const vals = Object.values(saved), total = vals.reduce((a,b)=>a+b,0), max = CRITERIA.length*3;
    document.getElementById('canTotal').textContent = vals.length ? `Your score: ${total} / ${max}` : '';
    if(vals.length >= CRITERIA.length){
      const good = total >= Math.ceil(max*0.8), msg = document.getElementById('canMsg');
      msg.className = 'feedback show ' + (good ? 'good' : 'meh');
      msg.textContent = good ? 'Great! You are ready for Unit 2.' : 'Good start! Practice the "Not yet" ones with a friend.';
      markActivityComplete('s7', {score:`${total}/${max}`});
    }
  }
  document.querySelectorAll('#app [data-can]').forEach(row=> row.addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    [...row.children].forEach(b=>b.classList.remove('sel')); btn.classList.add('sel');
    saved[row.dataset.can] = +btn.dataset.pts; setS('can', saved); upd();
  }));
  upd();
}

/* ===== Part 7: Exit Ticket (students write their introduction) ===== */
function renderExit(){
  const x = getS('exitData', {text:'', conf:0, hard:'', sent:false});
  return partHead(7,'Exit ticket') +
    step('Exit ticket', `<textarea id="exitText" class="challenge-textarea u1-exit-text" rows="7" maxlength="600" placeholder="Hello! ..." aria-label="My introduction" ${x.sent ? 'readonly' : ''} spellcheck="false">${esc(x.text)}</textarea><ul class="u1-parts" id="exitParts">${EXIT_WRITE.parts.map(p=>`<li>${esc(p.label)}</li>`).join('')}</ul><p class="u1-checknote">${esc(EXIT_WRITE.checkNote)}</p>`, esc(EXIT_WRITE.steps)) +
    step('How confident are you?', `<div class="u1-conf" id="exitConf">${[1,2,3,4,5].map(n=>`<button type="button" data-n="${n}" class="${x.conf===n ? 'sel' : ''}" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="u1-conf-scale"><span>Not confident</span><span>Very confident</span></div>
      <label class="exit-q" for="exitHard">One thing that is still hard (optional)</label><input type="text" class="u1-input" id="exitHard" maxlength="80" value="${esc(x.hard)}" autocomplete="off" ${x.sent ? 'readonly' : ''}>
      <button type="button" class="startbtn" id="exitSend">Send my exit ticket →</button><p class="u1-hint" id="exitWhy"></p><div class="feedback" id="exitFb"></div>`, esc(EXIT_WRITE.outcome), 'Exit ticket');
}
function wireExit(){
  const x = getS('exitData', {text:'', conf:0, hard:'', sent:false});
  const text = document.getElementById('exitText'), send = document.getElementById('exitSend'), why = document.getElementById('exitWhy'), fb = document.getElementById('exitFb');
  const hard = document.getElementById('exitHard');
  const words = ()=> (x.text.trim().match(/\S+/g) || []).length;
  const found = ()=> EXIT_WRITE.parts.map(p => p.find.test(x.text));
  function sentMessage(){ fb.className = 'feedback show good'; fb.textContent = 'Thank you! Your exit ticket is sent.'; }
  function upd(){
    const f = found();
    document.querySelectorAll('#exitParts li').forEach((li,i)=> li.classList.toggle('ok', f[i]));
    const missing = words() < EXIT_WRITE.minWords ? 'Go back and write a little more.' : !x.conf ? 'Choose a number from 1 to 5.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = x.sent ? '' : missing;
  }
  text.addEventListener('input', ()=>{ x.text = text.value; setS('exitData', x); upd(); });
  hard.addEventListener('input', ()=>{ x.hard = hard.value; setS('exitData', x); });
  document.getElementById('exitConf').addEventListener('click', e=>{
    const b = e.target.closest('button'); if(!b || x.sent) return;
    x.conf = +b.dataset.n; setS('exitData', x);
    document.querySelectorAll('#exitConf button').forEach(k=> k.classList.toggle('sel', k===b)); upd();
  });
  send.addEventListener('click', ()=>{
    if(send.disabled) return;
    x.sent = true; setS('exitData', x);
    const n = found().filter(Boolean).length;
    const writing = x.text.trim() + (x.hard.trim() ? ` | Still hard: ${x.hard.trim()}` : '');
    /* The progress Sheet keeps the score column, so the writing goes there in its own record for the teacher to read. */
    sendGranularRecord('Exit writing', {score: writing});
    markActivityComplete('exit', {score:`Word check ${n}/${EXIT_WRITE.parts.length} | confidence ${x.conf}/5`, answers: writing});
    text.readOnly = true; hard.readOnly = true; sentMessage(); upd();
  });
  if(x.sent) sentMessage();
  upd();
}

/* ===================== COMPLETE ===================== */
function renderComplete(){
  return `
  <div class="cover complete-cover">
    <div class="cover-badge">UNIT 1 COMPLETE</div>
    <div class="u1-wave" aria-hidden="true">🎉</div>
    <h1>You can <span>say hello and introduce yourself.</span></h1>
    <p>Next: Unit 2 will be about small talk. Keep practicing your introduction!</p>
    <div class="complete-actions">
      <button class="tb-btn primary" id="completePracticeBtn" style="padding:16px 26px;font-size:15px;"><span class="icon-inline">${icon('rotateCcw',{size:16})}</span> Practice Again</button>
      <button class="tb-btn" id="completeHomeBtn" style="padding:16px 26px;font-size:15px;"><span class="icon-inline">${icon('home',{size:16})}</span> Back to Start</button>
      <a class="tb-btn" id="completeUnitsBtn" href="../index.html" style="padding:16px 26px;font-size:15px;">All Communication Units</a>
    </div>
    <div class="complete-stats" id="completeStats"></div>
  </div>`;
}
let lessonCompleteSent = false;
function wireComplete(){
  document.getElementById('completePracticeBtn').addEventListener('click', ()=> goTo(1));
  document.getElementById('completeHomeBtn').addEventListener('click', ()=> goTo(0));
  const stats = document.getElementById('completeStats');
  if(stats){
    stats.innerHTML = `
      <p class="complete-stats-intro">Your progress has been recorded.</p>
      <div class="complete-stats-row">
        <div class="complete-stat"><div class="num">${completedCount()}/${TRACKED_ACTIVITIES.length}</div><div class="lbl">Activities Completed</div></div>
      </div>`;
  }
  if(!lessonCompleteSent && Progress.studentId){
    lessonCompleteSent = true;
    sendProgressRecord(buildRecord('Lesson Complete', {score: `${completedCount()}/${TRACKED_ACTIVITIES.length}`, completionStatus:'completed'}));
  }
}

const RENDERERS = [
  {r:renderCover, w:null},
  {r:renderS1, w:wireS1},
  {r:renderS2, w:wireS2},
  {r:renderS3, w:wireS3},
  {r:renderS4, w:wireS4},
  {r:renderS5, w:wireS5},
  {r:renderS6, w:wireS6},
  {r:renderS7, w:wireS7},
  {r:renderExit, w:wireExit},
  {r:renderComplete, w:wireComplete}
];

/* ===================== ONE STEP AT A TIME =====================
   One bar at the bottom of the screen moves through the steps of a part, then
   on to the next part. Optional practice (.u1-more) opens from its own button. */
let stepNav = null, arriveAtEnd = false;
/* Leave room under the lesson for the bottom bar, whatever its height is. */
function fitNav(){ app.style.paddingBottom = stepNav && !stepNav.hidden ? `${stepNav.offsetHeight + 24}px` : ''; }
window.addEventListener('resize', fitNav);
function setupSteps(){
  if(!stepNav){
    stepNav = document.createElement('nav');
    stepNav.className = 'u1-nav'; stepNav.setAttribute('aria-label','Lesson steps');
    stepNav.innerHTML = `<button type="button" class="u1-nav-back">← Back</button>
      <div class="u1-nav-mid"><span class="u1-nav-count" aria-live="polite"></span><button type="button" class="u1-nav-more"></button></div>
      <button type="button" class="u1-nav-next">Next →</button>`;
    document.body.appendChild(stepNav);
  }
  const key = 'at_' + SECTION_META[current].key;
  const core = [...app.querySelectorAll('.u1-step:not(.u1-more)')], extra = [...app.querySelectorAll('.u1-more')];
  stepNav.hidden = !core.length;
  document.body.classList.toggle('u1-inpart', !!core.length);
  if(!core.length){ arriveAtEnd = false; fitNav(); return; }
  let at = arriveAtEnd ? core.length - 1 : Math.min(getS(key, 0), core.length - 1), more = -1;
  arriveAtEnd = false;
  const back = stepNav.querySelector('.u1-nav-back'), next = stepNav.querySelector('.u1-nav-next'), count = stepNav.querySelector('.u1-nav-count'), opt = stepNav.querySelector('.u1-nav-more');
  function paint(){
    stopSpeech(); app.querySelectorAll('audio').forEach(a=> a.pause());
    core.forEach((el,i)=> el.hidden = !(more < 0 && i === at));
    extra.forEach((el,i)=> el.hidden = i !== more);
    const inExtra = more >= 0, last = at === core.length - 1;
    const slide = (inExtra ? extra[more] : core[at]).dataset.slide;
    count.textContent = slide ? `Slide ${slide}` : 'Extra practice';
    opt.hidden = !extra.length || (!inExtra && !last);
    opt.textContent = inExtra ? 'Back to the lesson' : 'More practice (optional)';
    next.textContent = inExtra ? (more < extra.length - 1 ? 'Next →' : 'Done →') : (last ? 'Next part →' : 'Next →');
    if(!inExtra) setS(key, at);
    fitNav();
    window.scrollTo({top:0, behavior:'auto'});
  }
  back.onclick = ()=>{
    if(more >= 0){ more--; paint(); }
    else if(at > 0){ at--; paint(); }
    else { arriveAtEnd = true; goPrev(); }
  };
  next.onclick = ()=>{
    if(more >= 0){ more = more < extra.length - 1 ? more + 1 : -1; paint(); }
    else if(at < core.length - 1){ at++; paint(); }
    else { const k = SECTION_META[current + 1]; if(k) setS('at_' + k.key, 0); goNext(); }
  };
  opt.onclick = ()=>{ more = more >= 0 ? -1 : 0; paint(); };
  paint();
}

function renderAll(){
  buildProgress();
  stopSpeech(); stopTimer();
  app.innerHTML = RENDERERS[current].r();
  if(RENDERERS[current].w) RENDERERS[current].w();
  setupSteps();
  window.scrollTo({top:0, behavior:'auto'});
  updateTopbarBadge();
  saveCheckinState();
}
function goNext(){ if(current<RENDERERS.length-1){ current++; renderAll(); } }
function goPrev(){ if(current>0){ current--; renderAll(); } }
function goTo(i){ current = Math.max(0, Math.min(RENDERERS.length-1, i)); renderAll(); }

document.getElementById('btnHome').addEventListener('click', ()=>{ current=0; renderAll(); });

wireCheckin();
if(restoreCheckinState()){
  document.getElementById('checkinGate').style.display='none';
}
renderAll();
