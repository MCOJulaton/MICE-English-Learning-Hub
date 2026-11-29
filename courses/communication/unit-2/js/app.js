/* ===================== APP STATE / ROUTER =====================
   Same router, progress, check-in and voice system as the other English for
   Communication units. Unit 2 uses the browser's own text-to-speech (American
   English) for every listening activity, so it has no audio files. */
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

const TRACKED_ACTIVITIES = ['s1','s2','s3','s4','s5b','s5','s6','s7','exit'];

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
const CHECKIN_STORAGE_KEY = 'efc_u2_checkin';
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
    speakSequence(items){
      this.stop();
      queue = items; queueIndex = 0; playing = true; paused = false; onStateChange();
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

/* ===================== UNIT 2 HELPERS (shared) ===================== */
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
function stepsList(steps){ return `<ol class="u2-steps">${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`; }
function chipRow(items){
  return `<div class="u2-chips">${items.map(t=>`<span class="u2-chip">${esc(t)}${sayBtn(t.replace(/___/g,'...').replace(/\s+\.\.\./,' '))}</span>`).join('')}</div>`;
}

/* ===================== UNIT 2 HELPERS (chat) ===================== */
function speakChat(lines){
  if(!('speechSynthesis' in window)){ alert('Text-to-speech is not supported in this browser.'); return; }
  VoiceEngine.speakSequence(lines.map(l=>({text:l.text, opts:VOICE[l.who]})));
}
function chatHtml(lines, withRoles){
  return `<div class="u2-chat">${lines.map(l=>`
    <div class="u2-bubble ${l.who === 'A' ? 'a' : 'b'}">
      <span class="u2-who">${l.who}</span>
      <span class="u2-line">${esc(l.text)}</span>
      ${withRoles && l.role ? `<span class="u2-role r-${l.role}">${esc(ROLE_LABEL[l.role])}</span>` : ''}
    </div>`).join('')}</div>`;
}
function pickRow(options, attr, idx){
  return `<div class="choices" ${attr}="${idx}">${options.map((o,oi)=>`<button type="button" class="choice-btn" data-v="${oi}"><span class="letter">${'ABC'[oi]}</span> ${esc(o)}</button>`).join('')}</div>`;
}

/* ===================== SECTION RENDERERS =====================
   Each part is a row of small screens ("steps"), shown one at a time, like the
   classroom slides. Each screen uses the title of its slide and shows the same
   slide number (present.js gives it). .u2-more = optional practice. */
const OPT = '<span class="opt-badge">Optional</span>';
function partHead(n, title){ return `<div class="u2-parthead"><span>${efcPartName(n)}</span><h2 class="section-title u2-sr">${title}</h2></div>`; }
function screen(cls, title, body, hint, board){
  return `<section class="u2-screen${cls}" data-slide="${efcSlideNo(board || title) || ''}" hidden><h3 class="u2-screen-title">${esc(title)}</h3>${hint ? `<p class="u2-screen-hint">${hint}</p>` : ''}${body}</section>`;
}
function step(title, body, hint, board){ return screen('', title, body, hint, board); }
function more(title, body, board){ return screen(' u2-more', title, body, 'Optional practice.', board); }
function sayList(lines){ return `<div class="u2-saylist">${lines.map(l=>`<button type="button" class="u2-sayline" data-say="${esc(l)}">${esc(l)}</button>`).join('')}</div>`; }
function noteList(list){ return `<div class="u2-notes">${list.map(l=>`<div class="u2-frame"><span class="u2-frame-text">${esc(l.say)}</span>${sayBtn(l.say)}<span class="u2-frame-ex">${esc(l.note)}</span></div>`).join('')}</div>`; }
function helpGrid(){ return `<div class="u2-help">${HELP.map(g=>`<div><b>${esc(g.head)}</b>${g.items.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div>`; }
function timerRow(id, sec){ return `<div class="u2-timer-row"><button type="button" class="reveal-btn" data-clock="${id}" data-sec="${sec}">Start timer</button><span class="u2-timer" id="${id}">${fmtTime(sec)}</span></div>`; }
function wireClocks(){
  document.querySelectorAll('#app [data-clock]').forEach(b=> b.addEventListener('click', ()=>{
    document.querySelectorAll('#app [data-clock]').forEach(x=> x.disabled = false);
    b.disabled = true;
    runTimer(document.getElementById(b.dataset.clock), +b.dataset.sec, ()=>{ b.disabled = false; speak('Time is up!'); });
  }));
}
function checkRows(attr, items){ return items.map((c,i)=>`<div class="checklist-row" ${attr}="${i}"><div class="checklist-box">✓</div><div class="checklist-lbl">${esc(c)}</div></div>`).join(''); }
function wireChecks(attr, key, onChange){
  const set = new Set(getS(key, []));
  document.querySelectorAll(`#app [${attr}]`).forEach(row=>{
    const id = row.getAttribute(attr);
    if(set.has(id)) row.classList.add('checked');
    row.setAttribute('role','checkbox'); row.tabIndex = 0; row.setAttribute('aria-checked', set.has(id));
    const flip = ()=>{ row.classList.toggle('checked'); const on = row.classList.contains('checked'); row.setAttribute('aria-checked', on); if(on) set.add(id); else set.delete(id); setS(key, [...set]); onChange(set); };
    row.addEventListener('click', flip);
    row.addEventListener('keydown', e=>{ if(e.key===' ' || e.key==='Enter'){ e.preventDefault(); flip(); } });
  });
  onChange(set);
}

function renderCover(){
  return `
  <div class="cover u2-cover">
    <h1>Let's chat! <span>Small talk.</span></h1>
    <img class="section-hero-photo" src="../../../assets/images/efc-u2-cover.jpg" alt="Two university students chatting happily on a bench on campus">
    <div class="cover-objectives">
      <b>Today you can:</b>
      <ul>${LESSON_OBJECTIVES.map(o=>`<li>${esc(o)}</li>`).join('')}</ul>
      <p class="opt-note">${esc(LESSON_GOAL)}</p>
    </div>
    <button class="startbtn" onclick="goNext()">Start →</button>
  </div>`;
}

/* ===== Warm-Up: Stand Up, Sit Down ===== */
function renderS1(){
  return partHead(1,'Stand Up, Sit Down') +
    step('Stand Up, Sit Down', stepsList(STAND_UP.steps), 'Listen to your teacher.') +
    step('Five sentences', `${sayList(STAND_UP.sentences)}<p class="u2-q">You can say:</p>${sayList(STAND_UP.helpers)}${checkRows('data-su', ['I stood up for a sentence.', 'I said "Me too!" to a classmate.', 'I asked a classmate a question.'])}`, 'Tap to listen. Check when you finish.');
}
function wireS1(){
  wireSay();
  wireChecks('data-su', 'standup', done=>{ if(done.size >= 3) markActivityComplete('s1', {completionStatus:'reached'}); });
}

/* ===== The Small Talk Pattern ===== */
function patternHtml(){ return `<div class="u2-steps2">${PATTERN.map((p,i)=>`<div class="u2-step r-${p.key}"><div class="u2-step-n">${i+1}</div><div class="u2-step-main"><b>${esc(p.name)}</b><span class="u2-step-ex">${esc(p.ex)} ${sayBtn(p.ex)}</span><span class="u2-step-note">${esc(p.note)}</span></div></div>`).join('')}</div>`; }
function renderS2(){
  const bank = QUESTION_BANK.map(g=>`<div class="u2-bank-group"><div class="u2-bank-title">${esc(g.head)}</div>${g.items.map(it=>`<div class="u2-qa"><div class="u2-qa-q">${esc(it.q)} ${sayBtn(it.q)}</div><div class="u2-qa-a">${esc(it.short)}</div></div>`).join('')}</div>`).join('');
  return partHead(2,'The Small Talk Pattern') +
    step('Ask, Answer, Add, Ask back', patternHtml()) +
    step('Model chat', `${chatHtml(MODEL_CHAT, true)}<button type="button" class="reveal-btn" id="hearModel">Hear the chat</button>`) +
    step('Safe topics', `<div class="u2-topics">${SAFE_TOPICS.map((x,i)=>`<button type="button" class="u2-topic" data-safe="${i}">${esc(x.t)}<small></small></button>`).join('')}</div><p class="u2-note">${esc(SAFE_NOTE)}</p>`, 'Good for a first chat? Think. Then tap.') +
    step('Questions', `<div class="u2-bank">${bank}</div>`, 'Questions you can ask.') +
    PICK_QUESTION.map((q,i)=> step('Which question?', `<p class="u2-bigq">${esc(q.goal)}</p>${pickRow(q.options,'data-pq',i)}`, `${i+1} of ${PICK_QUESTION.length}`)).join('') +
    step('Add an idea', `${sayList(ADD_MENU.items)}<div class="rule-box"><b>Example</b><p style="margin:8px 0 0;">${esc(ADD_MENU.example)} ${sayBtn(ADD_MENU.example)}</p></div>`, 'Give one more idea.') +
    step('Reactions', `<div class="u2-cards">${REACTIONS.map(r=>`<div class="u2-card"><div class="u2-card-main">${esc(r.say)}</div><div class="u2-card-sub">${esc(r.note)}</div>${sayBtn(r.say)}</div>`).join('')}</div>`) +
    ME_TOO_QUIZ.map((q,i)=> step('Me too or Me neither?', `<p class="u2-bigq">"${esc(q.line)}"</p>${pickRow(q.options,'data-mt',i)}${i === 0 ? `<p class="u2-note">${esc(ME_TOO_TIP)}</p>` : ''}`, `${i+1} of ${ME_TOO_QUIZ.length}`)).join('');
}
function wireS2(){
  wireSay();
  document.getElementById('hearModel').addEventListener('click', ()=> speakChat(MODEL_CHAT));
  document.querySelectorAll('#app [data-safe]').forEach(b=> b.addEventListener('click', ()=>{
    const ok = SAFE_TOPICS[+b.dataset.safe].ok;
    b.classList.add(ok ? 'yes' : 'care'); b.querySelector('small').textContent = ok ? 'Good to start' : 'Be careful';
  }));
  const mtDone = new Set(), pqDone = new Set(); let mtScore = 0, pqScore = 0;
  function maybeFinish(){
    if(mtDone.size >= ME_TOO_QUIZ.length){
      markActivityComplete('s2', {score:`Me too ${mtScore}/${ME_TOO_QUIZ.length} | Questions ${pqScore}/${PICK_QUESTION.length}`});
    }
  }
  function wireQuiz(attr, list, done, onRight){
    list.forEach((q,i)=>{
      const box = document.querySelector(`[${attr}="${i}"]`);
      box.addEventListener('click', e=>{
        const btn = e.target.closest('.choice-btn'); if(!btn || done.has(i)) return;
        done.add(i);
        const kids = [...box.children];
        if(+btn.dataset.v === q.correct){ btn.classList.add('correct'); onRight(); }
        else { btn.classList.add('wrong'); kids[q.correct].classList.add('correct'); }
        speak(q.options[q.correct]);
        maybeFinish();
      });
    });
  }
  wireQuiz('data-mt', ME_TOO_QUIZ, mtDone, ()=>{ mtScore++; });
  wireQuiz('data-pq', PICK_QUESTION, pqDone, ()=>{ pqScore++; });
}

/* ===== Listen to the Chat ===== */
function playBtn(attr, label){ return `<button type="button" class="startbtn u2-play u2-bigplay" ${attr}>${icon('play',{size:22})} ${esc(label || 'Listen')}</button>`; }
function abScreen(key, title){
  return step(title, `${playBtn(`data-hearab="${key}"`)}<div class="u2-opts" data-ab="${key}"><button type="button" class="u2-opt" data-v="Friendly">Friendly</button><button type="button" class="u2-opt" data-v="Awkward">Awkward</button></div><div class="feedback u2-msg"></div><div class="u2-after" hidden>${chatHtml(key === 'a' ? CHAT_A : CHAT_B, false)}</div>`, 'Listen. Is the chat friendly or awkward?');
}
function chatTasks(c, ci){
  return c.tasks.map((t,ti)=> ({t, ti, html:`<p class="u2-bigq">${esc(t.q)}</p><div class="u2-numrow" data-task="${ci}-${ti}">${c.lines.map((l,li)=>`<button type="button" class="u2-num" data-v="${li}">${li+1}</button>`).join('')}</div>${playBtn(`data-hearchat="${ci}"`, 'Listen again')}<div class="feedback u2-msg"></div>`}));
}
function lineButtons(c, ci){ return `<div class="u2-lines">${c.lines.map((l,li)=>`<button type="button" class="u2-linebtn" data-hearline="${ci}-${li}" aria-label="Hear line ${li+1}">${li+1}</button>`).join('')}</div>`; }
function renderS3(){
  const core = CHATS[0], extra = CHATS[1];
  return partHead(3,'Listen to the Chat') +
    abScreen('a', 'Chat A') +
    abScreen('b', 'Chat B') +
    step('What is better?', `<div class="u2-cols"><div>${checkRows('data-better', BETTER)}</div><div class="u2-moves">${CHAT_B.map(l=>`<p><em>${esc(l.move)}</em><b>${l.who}:</b> ${esc(l.text)}</p>`).join('')}</div></div>`, 'Why is Chat B friendly? Check.') +
    step('Food chat', `${playBtn('data-hearchat="0"')}${lineButtons(core, 0)}`, 'Listen. Tap a number to hear one line.') +
    chatTasks(core, 0).map(x=> step(`Food chat: question ${x.ti+1}`, x.html)).join('') +
    REACTION_LISTEN.map((r,i)=> step(`Reaction ${i+1}`, `${playBtn(`data-hearreact="${i}"`)}${pickRow(r.options,'data-rl',i)}`, 'Choose the best reaction.')).join('') +
    more(extra.title, `${playBtn('data-hearchat="1"')}${lineButtons(extra, 1)}${chatTasks(extra, 1).map(x=>x.html).join('')}`);
}
function wireS3(){
  wireSay();
  let answered = 0, correct = 0;
  const needed = CHATS[0].tasks.length + REACTION_LISTEN.length;
  function bump(isRight, coreItem){
    if(!coreItem) return;
    answered++; if(isRight) correct++;
    if(answered >= needed) markActivityComplete('s3', {score:`${correct}/${needed}`});
  }
  document.querySelectorAll('#app [data-hearab]').forEach(b=> b.addEventListener('click', ()=> speakChat(b.dataset.hearab === 'a' ? CHAT_A : CHAT_B)));
  document.querySelectorAll('#app [data-ab]').forEach(row=> row.addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const right = row.dataset.ab === 'a' ? 'Awkward' : 'Friendly', ok = btn.dataset.v === right;
    row.querySelectorAll('button').forEach(x=> x.classList.toggle('sel', x === btn));
    const box = row.parentElement, msg = box.querySelector('.u2-msg');
    msg.className = 'feedback u2-msg show ' + (ok ? 'good' : 'meh'); msg.textContent = ok ? `Yes. This chat is ${right.toLowerCase()}.` : 'Listen again.';
    if(ok) box.querySelector('.u2-after').hidden = false;
  }));
  wireChecks('data-better', 'better', ()=>{});
  document.querySelectorAll('#app [data-hearchat]').forEach(b=> b.addEventListener('click', ()=> speakChat(CHATS[+b.dataset.hearchat].lines)));
  document.querySelectorAll('#app [data-hearline]').forEach(b=> b.addEventListener('click', ()=>{
    const [ci, li] = b.dataset.hearline.split('-').map(Number); const l = CHATS[ci].lines[li]; speak(l.text, VOICE[l.who]);
  }));
  document.querySelectorAll('#app [data-task]').forEach(row=> row.addEventListener('click', e=>{
    const btn = e.target.closest('.u2-num'); if(!btn || row.dataset.done) return;
    row.dataset.done = '1';
    const [ci, ti] = row.dataset.task.split('-').map(Number), c = CHATS[ci], task = c.tasks[ti], right = +btn.dataset.v === task.correct;
    btn.classList.add(right ? 'correct' : 'wrong'); if(!right) row.children[task.correct].classList.add('correct');
    let msg = row.nextElementSibling; while(msg && !msg.classList.contains('u2-msg')) msg = msg.nextElementSibling;
    const l = c.lines[task.correct]; msg.className = 'feedback u2-msg show ' + (right ? 'good' : 'meh'); msg.textContent = `Line ${task.correct+1}: ${l.who}: ${l.text}`;
    bump(right, !c.optional);
  }));
  REACTION_LISTEN.forEach((r,i)=>{
    document.querySelector(`[data-hearreact="${i}"]`).addEventListener('click', ()=> speak(r.say, {pitch:r.pitch}));
    const box = document.querySelector(`[data-rl="${i}"]`);
    box.addEventListener('click', e=>{
      const btn = e.target.closest('.choice-btn'); if(!btn || box.dataset.done) return;
      box.dataset.done = '1';
      const kids = [...box.children]; const right = +btn.dataset.v === r.correct;
      btn.classList.add(right ? 'correct' : 'wrong'); if(!right) kids[r.correct].classList.add('correct');
      bump(right, true);
    });
  });
}

/* ===== Say It! and the Because Bridge ===== */
const LADDER = [{key:'L1'}, {key:'L2'}, {key:'L3'}, {key:'L4'}];
function myChat(){ return getS('myChat', {topic:'', ans:'Yes, I do.', add:''}); }
function didBtn(key, label){ return `<button type="button" class="startbtn u2-did" data-did="${key}">${esc(label)}</button>`; }
function renderS4(){
  const my = myChat();
  const link = SOUND_TIPS.linking.map(l=>`<div class="u2-contr"><span>${esc(l.full)}</span><b>→</b><span class="u2-short">${esc(l.fast)}</span>${sayBtn(l.ex)}</div>`).join('');
  const into = SOUND_TIPS.intonation.map(t=>`<div class="u2-into"><span class="u2-into-text">${esc(t.text)}</span><span class="u2-arrow ${t.arrow}">${t.arrow==='up' ? '↗' : '↘'}</span><span class="u2-into-note">${esc(t.note)}</span>${sayBtn(t.text)}</div>`).join('');
  return partHead(4,'Say It!') +
    step('Voice up and down', into, 'Listen. Then say it.') +
    step('Say it', `${sayList(LADDER_CHAT)}<button type="button" class="reveal-btn" data-say="${esc(LADDER_CHAT.join(' '))}">Hear all</button>${didBtn('L1', 'I said it out loud')}`, 'Listen to each line. Say it.') +
    step('Fewer words', `<div class="u2-form"><label>Do you like <input type="text" class="u2-input" data-my="topic" value="${esc(my.topic)}" maxlength="30" placeholder="music" autocomplete="off"> ?</label>
      <label>My answer <select class="u2-input" data-my="ans"><option${my.ans==='Yes, I do.'?' selected':''}>Yes, I do.</option><option${my.ans==='No, I don’t.'?' selected':''}>No, I don’t.</option></select></label>
      <label>I add one idea <input type="text" class="u2-input" data-my="add" value="${esc(my.add)}" maxlength="60" placeholder="I listen to music every day." autocomplete="off"></label></div>
      <p class="u2-live" id="myChatText"></p><button type="button" class="reveal-btn" id="hearMine">Hear my chat</button>${didBtn('L2', 'I said it out loud')}`, 'Use your ideas.', 'Fewer words') +
    step('Key words', `<div class="u2-keys"><span>ASK</span><span>ANSWER</span><span>ADD</span><span>ASK BACK</span><span>REACT</span></div>${didBtn('L3', 'I said it from the key words')}`, 'Look only at these words. Chat with a partner.', 'Fewer words') +
    step('No words', `<p class="u2-huge">Chat with your partner.</p>${timerRow('npTimer', 60)}${didBtn('L4', 'I chatted with no paper')}`, 'It is OK to ask for help.') +
    step('Because Bridge', sayList(BECAUSE), '"Because" gives a reason. It is one way to add.') +
    step('Complete the bridge', `<div class="u2-bridge">${BRIDGE.map((b,i)=>`<label>${esc(b.replace(' ___.',''))} <input type="text" class="u2-input" data-bridge="${i}" maxlength="40" autocomplete="off" aria-label="${esc(b)}"></label>`).join('')}</div>${sayList(BRIDGE_WORDS)}`, 'Write your idea. Say it to your partner.') +
    more('Sound tips', `<div class="u2-tip"><b>Words join together</b><p>${esc(SOUND_TIPS.linkingNote)}</p>${link}</div><div class="u2-tip"><b>Important words</b><p>${esc(SOUND_TIPS.stress.note)}</p><div class="u2-stress">${esc(SOUND_TIPS.stress.text)} ${sayBtn(SOUND_TIPS.stress.text)}</div></div>`) +
    more('Echo Race', stepsList(ECHO_RACE.steps));
}
function wireS4(){
  wireSay(); wireClocks();
  const done = new Set(getS('ladder', []));
  document.querySelectorAll('#app [data-did]').forEach(b=>{
    if(done.has(b.dataset.did)){ b.textContent = 'Done!'; b.classList.add('u2-isdone'); }
    b.addEventListener('click', ()=>{
      done.add(b.dataset.did); setS('ladder', [...done]); b.textContent = 'Done!'; b.classList.add('u2-isdone');
      if(done.size >= LADDER.length) markActivityComplete('s4', {completionStatus:'completed'});
    });
  });
  function upd(){ const m = myChat(); document.getElementById('myChatText').innerHTML = `Do you like <b>${esc(m.topic || '___')}</b>? <b>${esc(m.ans)}</b> <b>${esc(m.add || '___')}</b> What about you?`; }
  document.querySelectorAll('#app [data-my]').forEach(inp=>{
    const h = ()=>{ const m = myChat(); m[inp.dataset.my] = inp.value; setS('myChat', m); upd(); };
    inp.addEventListener('input', h); inp.addEventListener('change', h);
  });
  upd();
  document.getElementById('hearMine').addEventListener('click', ()=>{ const m = myChat(); speak(`Do you like ${m.topic || 'music'}? ${m.ans} ${m.add || 'I listen to music every day.'} What about you?`); });
  const bridge = getS('bridge', []);
  document.querySelectorAll('#app [data-bridge]').forEach(inp=>{ inp.value = bridge[+inp.dataset.bridge] || ''; inp.addEventListener('input', ()=>{ bridge[+inp.dataset.bridge] = inp.value; setS('bridge', bridge); }); });
}

/* ===== Open, Close and Rescue ===== */
function renderS5b(){
  return partHead(5,'Open, Close and Rescue') +
    step('Open', noteList(OPEN_CLOSE.open), 'Say hello and your name.') +
    step('Close', noteList(OPEN_CLOSE.close), 'Finish politely.') +
    step('Ask for help', noteList(RESCUE), 'Do not stop. Say one of these.') +
    OC_QUIZ.map((q,i)=> step('What do you say?', `<p class="u2-bigq">${esc(q.q)}</p>${pickRow(q.options,'data-oc',i)}`, `${i+1} of ${OC_QUIZ.length}`)).join('') +
    step('Partner practice', `${stepsList(OC_PRACTICE.steps)}${timerRow('ocTimer', 60)}<button type="button" class="startbtn" id="ocDone">We practiced</button><div class="u2-score" id="ocScore"></div>`);
}
function wireS5b(){
  wireSay(); wireClocks();
  let practiced = getS('ocPracticed', false); const done = new Set(); let right = 0;
  function finish(){
    document.getElementById('ocScore').textContent = practiced ? 'Partner practice done.' : '';
    if(done.size >= OC_QUIZ.length && practiced) markActivityComplete('s5b', {score:`${right}/${OC_QUIZ.length}`});
  }
  OC_QUIZ.forEach((q,i)=>{
    const box = document.querySelector(`[data-oc="${i}"]`);
    box.addEventListener('click', e=>{
      const btn = e.target.closest('.choice-btn'); if(!btn || done.has(i)) return;
      done.add(i);
      if(+btn.dataset.v === q.correct){ btn.classList.add('correct'); right++; }
      else { btn.classList.add('wrong'); [...box.children][q.correct].classList.add('correct'); }
      speak(q.options[q.correct]);
      finish();
    });
  });
  document.getElementById('ocDone').addEventListener('click', ()=>{ practiced = true; setS('ocPracticed', true); finish(); });
  finish();
}

/* ===== Spin & Talk, four rounds with new partners ===== */
function renderS5(){
  const checks = `<div class="u2-checkchips">${SPIN_CHECKS.map(c=>`<button type="button" data-sc aria-pressed="false">${esc(c)}</button>`).join('')}</div>`;
  const spin = i => `<div class="u2-spin-card" data-card="${i}" aria-live="polite">Tap "Spin" for a topic.</div><button type="button" class="reveal-btn" data-spin="${i}">Spin</button>`;
  return partHead(6,'Spin & Talk') +
    step('Spin & Talk', stepsList(SPIN_RULES)) +
    step('Help slide', helpGrid()) +
    ROUNDS.map((r,i)=> step(`Round ${i+1}`, `${spin(i)}${timerRow(`rt${i}`, r.sec)}${r.help ? checks : ''}<button type="button" class="startbtn" data-round="${i}">Round done</button>`, esc(r.note))).join('') +
    more(SNAKES.title, `<p>${esc(SNAKES.intro)}</p>${stepsList(SNAKES.steps)}`) +
    more(CHAT_CHAIN.title, stepsList(CHAT_CHAIN.steps));
}
function wireS5(){
  wireSay(); wireClocks();
  const rounds = new Set(getS('rounds', [])); let last = -1;
  const check = ()=>{ if(rounds.size >= 2) markActivityComplete('s5', {completionStatus:'reached'}); };
  document.querySelectorAll('#app [data-spin]').forEach(b=> b.addEventListener('click', ()=>{
    let i; do { i = Math.floor(Math.random()*SPIN_TOPICS.length); } while(i === last);
    last = i; const s = SPIN_TOPICS[i];
    document.querySelector(`[data-card="${b.dataset.spin}"]`).innerHTML = `<div class="u2-spin-topic">${esc(s.topic)}</div><div class="u2-spin-q">${esc(s.q)}</div>`;
    speak(s.q);
  }));
  document.querySelectorAll('#app [data-sc]').forEach(b=> b.addEventListener('click', ()=> b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
  document.querySelectorAll('#app [data-round]').forEach(b=>{
    if(rounds.has(b.dataset.round)) b.textContent = 'Done!';
    b.addEventListener('click', ()=>{ rounds.add(b.dataset.round); setS('rounds', [...rounds]); b.textContent = 'Done!'; check(); });
  });
  check();
}

/* ===== Speaking Task ===== */
function renderS6(){
  const counters = TRACKER.map((t,i)=>`<div class="u2-counter"><span class="u2-counter-lbl">${esc(t)}</span><span class="u2-counter-ctl"><button type="button" class="u2-cbtn" data-cdec="${i}" aria-label="Minus one">−</button><b class="u2-cval" id="cv${i}">0</b><button type="button" class="u2-cbtn" data-cinc="${i}" aria-label="Plus one">+</button></span></div>`).join('');
  return partHead(7,'Meet Someone New') +
    step(CHAT_TASK.title, `${stepsList(CHAT_TASK.steps)}<p class="u2-note">${esc(CHAT_TASK.how)}</p>`) +
    step('Record and privacy', `${stepsList(RECORD_STEPS)}<div class="rule-box"><b>Your privacy</b>${PRIVACY.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`, 'Read this before you record.') +
    step('Groups of three', stepsList(TRIO)) +
    step('Speaking timer', `<div class="u2-timers">${timerRow('spTimer', 120)}${timerRow('triTimer', 180)}</div><p class="u2-q">Your classmate watches and checks:</p>${checkRows('data-pc', PEER_CHECKLIST)}<div class="u2-score" id="pcScore"></div><button type="button" class="startbtn" id="s6done">We finished the task →</button>`, 'Two people: 2 minutes. Three people: 3 minutes.') +
    more('My chat counter', `<p class="u2-screen-hint">Use this in practice. Tap + each time.</p>${counters}`) +
    more('Mystery topics', `<p class="u2-screen-hint">Pick one topic. Chat for 1 minute.</p>${sayList(MYSTERY)}`);
}
function wireS6(){
  wireSay(); wireClocks();
  const counts = getS('counts', [0,0,0,0]);
  function paint(){ counts.forEach((v,i)=>{ const el = document.getElementById('cv'+i); if(el) el.textContent = v; }); }
  paint();
  document.querySelectorAll('#app [data-cinc]').forEach(b=> b.addEventListener('click', ()=>{ counts[+b.dataset.cinc]++; setS('counts', counts); paint(); }));
  document.querySelectorAll('#app [data-cdec]').forEach(b=> b.addEventListener('click', ()=>{ const i = +b.dataset.cdec; counts[i] = Math.max(0, counts[i]-1); setS('counts', counts); paint(); }));
  let checked = new Set();
  wireChecks('data-pc', 'peer', set=>{ checked = set; document.getElementById('pcScore').textContent = `${set.size} / ${PEER_CHECKLIST.length}`; });
  document.getElementById('s6done').addEventListener('click', ()=>{
    markActivityComplete('s6', {score:`${checked.size}/${PEER_CHECKLIST.length} | questions ${counts[0]}`});
    goNext();
  });
}

/* ===== Self-Check ===== */
function renderS7(){
  const saved = getS('can', {});
  const rows = CAN_DO.map((c,i)=>`<div class="rubric-row"><div><div class="lbl">${esc(c)}</div></div><div class="rate" data-can="${i}">${SCALE.map(s=>`<button type="button" data-pts="${s.v}" class="${saved[i]===s.v ? 'sel' : ''}">${esc(s.label)}</button>`).join('')}</div></div>`).join('');
  return partHead(8,'Self-Check') +
    step('Check yourself', `${rows}<div class="u2-score" id="canTotal"></div><div class="feedback" id="canMsg"></div>`, 'Be honest. Choose one for each sentence.') +
    more('Practice at home', `<p class="u2-screen-hint">${esc(EXTRA.note)}</p><a class="startbtn u2-extra-link" href="${EXTRA.href}" target="_blank" rel="noopener">${esc(EXTRA.label)} →</a>`);
}
function wireS7(){
  const saved = getS('can', {});
  function upd(){
    const vals = Object.values(saved);
    const total = vals.reduce((a,b)=>a+b,0);
    document.getElementById('canTotal').textContent = vals.length ? `Your score: ${total} / ${CAN_DO.length*3}` : '';
    const msg = document.getElementById('canMsg');
    if(vals.length >= CAN_DO.length){
      const goodAt = Math.ceil(CAN_DO.length*3*0.8);
      msg.className = 'feedback show ' + (total >= goodAt ? 'good' : 'meh');
      msg.textContent = total >= goodAt ? 'Great! You are ready for Unit 3.' : 'Good start! Practice the "Not yet" ones with a friend.';
      markActivityComplete('s7', {score:`${total}/${CAN_DO.length*3}`});
    }
  }
  document.querySelectorAll('#app [data-can]').forEach(row=> row.addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    [...row.children].forEach(b=>b.classList.remove('sel')); btn.classList.add('sel');
    saved[row.dataset.can] = +btn.dataset.pts; setS('can', saved); upd();
  }));
  upd();
}

/* ===================== COMPLETE ===================== */
function renderComplete(){
  return `
  <div class="cover complete-cover">
    <div class="cover-badge">UNIT 2 COMPLETE</div>
    <div class="u2-wave" aria-hidden="true">🎉</div>
    <h1>Nice talking <span>to you!</span></h1>
    <p>Recorded a video? Send it to your teacher on LINE before 6:00 p.m. today. Next: Unit 3, likes and dislikes.</p>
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

/* ===== Exit Ticket (shared component, see js/exit-ticket.js) =====
   Its two panels become two screens. The progress Sheet keeps the score column,
   so the optional note is also sent there as its own "Exit note" record. */
function renderExit(){
  const box = document.createElement('div'); box.innerHTML = renderExitTicket(EXIT_CFG);
  const panels = box.querySelectorAll('.panel');
  return partHead(8,'Exit ticket') +
    step('Exit ticket', `<div class="panel u2-exitq">${panels[0].innerHTML}</div>`, 'Choose the best answer.') +
    step('How confident are you?', `<div class="panel">${panels[1].innerHTML}</div>`, '', 'Exit ticket');
}
function wireExit(){
  wireExitTicket(EXIT_CFG, (score, note)=>{
    if(note) sendGranularRecord('Exit note', {score: note});
    markActivityComplete('exit', {score, answers: note});
  });
}

const RENDERERS = [
  {r:renderCover, w:null},
  {r:renderS1, w:wireS1},
  {r:renderS2, w:wireS2},
  {r:renderS3, w:wireS3},
  {r:renderS4, w:wireS4},
  {r:renderS5b, w:wireS5b},
  {r:renderS5, w:wireS5},
  {r:renderS6, w:wireS6},
  {r:renderS7, w:wireS7},
  {r:renderExit, w:wireExit},
  {r:renderComplete, w:wireComplete}
];

/* ===================== ONE STEP AT A TIME =====================
   One bar at the bottom of the screen moves through the steps of a part, then
   on to the next part. Optional practice (.u2-more) opens from its own button. */
let stepNav = null, arriveAtEnd = false;
/* Leave room under the lesson for the bottom bar, whatever its height is. */
function fitNav(){ app.style.paddingBottom = stepNav && !stepNav.hidden ? `${stepNav.offsetHeight + 24}px` : ''; }
window.addEventListener('resize', fitNav);
function setupSteps(){
  if(!stepNav){
    stepNav = document.createElement('nav');
    stepNav.className = 'u2-nav'; stepNav.setAttribute('aria-label','Lesson steps');
    stepNav.innerHTML = `<button type="button" class="u2-nav-back">← Back</button>
      <div class="u2-nav-mid"><span class="u2-nav-count" aria-live="polite"></span><button type="button" class="u2-nav-more"></button></div>
      <button type="button" class="u2-nav-next">Next →</button>`;
    document.body.appendChild(stepNav);
  }
  const key = 'at_' + SECTION_META[current].key;
  const core = [...app.querySelectorAll('.u2-screen:not(.u2-more)')], extra = [...app.querySelectorAll('.u2-more')];
  stepNav.hidden = !core.length;
  document.body.classList.toggle('u2-inpart', !!core.length);
  if(!core.length){ arriveAtEnd = false; fitNav(); return; }
  let at = arriveAtEnd ? core.length - 1 : Math.min(getS(key, 0), core.length - 1), more = -1;
  arriveAtEnd = false;
  const back = stepNav.querySelector('.u2-nav-back'), next = stepNav.querySelector('.u2-nav-next'), count = stepNav.querySelector('.u2-nav-count'), opt = stepNav.querySelector('.u2-nav-more');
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
