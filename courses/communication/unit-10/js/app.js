/* ===================== APP STATE =====================
   Check-in, progress records, saved answers and the voice, as in the other
   English for Communication units. The lesson itself is the slides (present.js):
   one screen for the projector, phones and iPads. This file also shows the
   optional "Extra practice" screens, which open from the slides. */
let unitState = {};
const app = document.getElementById('app');

/* ===================== DATA COLLECTION MODULE ===================== */
const DATA_ENDPOINT = "https://script.google.com/macros/s/AKfycbxDECOuXf3HMxPVLT1fhfOHE5g-Gq1juG5enaCoUrShk9vEMfctgy-URKmqmvPGeoE/exec";

const TRACKED_ACTIVITIES = ['s1','s2','s3','s4','s6','s6b','s5','s7','s9','s10','s11','exit'];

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
  /* Nothing is recorded until a student checks in. */
  if(!Progress.studentId) return;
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
  if(!Progress.studentId) return;
  sendProgressRecord(buildRecord(label, {score: opts.score ?? null, completionStatus: opts.completionStatus || 'completed'}));
}
function completedCount(){ return TRACKED_ACTIVITIES.filter(k => Progress.activities[k]).length; }
function updateTopbarBadge(){
  if(window.Deck) Deck.who();
  const elx = document.getElementById('studentBadge');
  if(!elx) return;
  if(!Progress.studentName){ elx.style.display='none'; return; }
  elx.style.display='';
  elx.innerHTML = `<b>${Progress.studentName}</b> · ${completedCount()}/${TRACKED_ACTIVITIES.length} done <button type="button" id="studentSwitchBtn" class="student-switch-btn" title="Not you? Check in again">Switch</button>`;
  const switchBtn = document.getElementById('studentSwitchBtn');
  if(switchBtn) switchBtn.addEventListener('click', resetCheckin);
}

/* ===================== RESUME IF THE PAGE RELOADS OR CLOSES =====================
   Saves check-in, slide and answers to this browser only (localStorage), scoped to
   this unit, so an accidental reload/back/close picks up where you left off instead
   of showing the check-in gate again. Expires at midnight so it still asks a fresh
   check-in next class rather than skipping it forever on a shared computer. */
const CHECKIN_STORAGE_KEY = 'efc_u10_checkin';
function todayStr(){ return new Date().toISOString().slice(0,10); }
function saveCheckinState(){
  if(!Progress.studentId) return;
  try{
    localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify({
      studentId: Progress.studentId, firstName: Progress.firstName, lastName: Progress.lastName,
      studentName: Progress.studentName, date: Progress.date, startTime: Progress.startTime,
      activities: Progress.activities, unitState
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
  unitState = saved.unitState || {};
  return true;
}
function resetCheckin(){
  clearCheckinState();
  clearSharedIdentity();
  Progress.studentId=''; Progress.firstName=''; Progress.lastName=''; Progress.studentName='';
  Progress.date=''; Progress.startTime=''; Progress.activities={};
  unitState = {};
  closeExtras(false);
  Deck.reset();
  document.getElementById('checkinForm').reset();
  updateTopbarBadge();
}

/* The check-in screen. It covers the slides until it is closed. */
function showGate(){
  const form = document.getElementById('checkinForm');
  form.classList.remove('checked-in');
  document.getElementById('checkinConfirm').classList.remove('show');
  document.body.classList.add('pr-gate');
  document.getElementById('checkinGate').style.display='';
}
function hideGate(){
  document.body.classList.remove('pr-gate');
  document.getElementById('checkinGate').style.display='none';
}
function askCheckin(switching){
  if(switching) resetCheckin(); else prefillCheckinFromMemory();
  showGate();
  document.getElementById('ciId').focus();
}

/* "Lesson Complete" is sent on the last slide, and again only if the count changes. */
function finishLesson(note){
  if(!Progress.studentId) return;
  if(note) note.textContent = `You finished ${completedCount()} of ${TRACKED_ACTIVITIES.length} activities.`;
  const score = `${completedCount()}/${TRACKED_ACTIVITIES.length}`;
  if(getS('endSent', '') === score) return;
  setS('endSent', score);
  sendProgressRecord(buildRecord('Lesson Complete', {score, completionStatus:'completed'}));
}

/* ===================== DEEP LINKS ===================== */
/* A link such as ?section=exit opens the slides at that part. */
const linkedSection = () => new URLSearchParams(location.search).get('section');
function openSlides(section){ hideGate(); Deck.start(section); }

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
    const firstTime = !document.body.classList.contains('pr-open');
    setTimeout(()=>{ openSlides(firstTime ? linkedSection() : null); Deck.check(); }, 900);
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
/* Fixed words and sentences have recorded voices (js/efc-voice.js). The browser voice reads
   only what has no recording (a student's own sentences), or when a recording cannot play. */
function browserSpeak(items){
  if(!('speechSynthesis' in window)) { alert('Text-to-speech is not supported in this browser.'); return; }
  if(items.length === 1) VoiceEngine.speakLine(items[0].text, items[0].opts);
  else VoiceEngine.speakSequence(items);
}
function speakItems(items){
  stopSpeech();
  if(window.EfcVoice && EfcVoice.play(items, browserSpeak)) return;
  browserSpeak(items);
}
function speak(text, opts){ speakItems([{text, opts}]); }

function stopSpeech(){
  if(window.EfcVoice) EfcVoice.stop();
  if('speechSynthesis' in window) VoiceEngine.stop();
}

/* ===================== UNIT 6 HELPERS (shared) ===================== */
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
function stepsList(steps){ return `<ol class="u10-steps">${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`; }
function chipRow(items){
  return `<div class="u10-chips">${items.map(t=>`<span class="u10-chip">${esc(t)}${sayBtn(t.replace(/___/g,'...').replace(/\s+\.\.\./,' '))}</span>`).join('')}</div>`;
}

/* ===================== EXTRA PRACTICE SCREENS ===================== */
function sayList(lines){ return `<div class="u10-saylist">${lines.map(l=>`<button type="button" class="u10-sayline" data-say="${esc(l)}">${esc(l)}</button>`).join('')}</div>`; }
/* Part number on the slides -> optional screens for that part. */
const EXTRAS = {
  2: [{
    title: 'More home talk',
    body: ()=> `<p class="u10-screen-hint">Tap a sentence. Hear it. Say it with a partner.</p><div class="u10-vlog"><div><b>Rooms</b>${sayList(ROOMS.map(r=>r.say))}</div><div><b>Home words</b>${sayList(FEATURE_PAIRS.flatMap(p=>[featureSay(p.a.word), featureSay(p.b.word)]).concat(FEATURE_SINGLES.map(featureSay)))}</div><div><b>I want ... because ...</b>${sayList(BECAUSE.map(b=>b.say))}</div></div>`
  }],
  7: [{
    title: 'Write about your home',
    body: ()=> `<p class="u10-screen-hint">Optional. Write 6 sentences about your perfect home in your notebook.</p><div class="u10-vlog"><div><b>Frames</b>${sayList(WRITE_FRAMES.map(f=>f.replace(/_+/g, '...')))}</div></div><p class="u10-screen-hint">${esc(EXTRA.note)}</p>`
  }]
};

/* ===================== EXTRA PRACTICE =====================
   Optional screens for the part on the board. "Back to the slides" returns to the
   same slide. */
let extraNav = null;
function showExtras(part){
  const list = EXTRAS[part]; let at = 0;
  if(!extraNav){
    extraNav = document.createElement('nav');
    extraNav.className = 'u10-nav'; extraNav.setAttribute('aria-label','Extra practice');
    extraNav.innerHTML = `<button type="button" class="u10-nav-back">← Back</button>
      <div class="u10-nav-mid"><span class="u10-nav-count" aria-live="polite"></span></div>
      <button type="button" class="u10-nav-next">Next →</button>`;
    document.body.appendChild(extraNav);
  }
  const back = extraNav.querySelector('.u10-nav-back'), next = extraNav.querySelector('.u10-nav-next'), count = extraNav.querySelector('.u10-nav-count');
  function paint(){
    stopSpeech(); stopTimer(); app.querySelectorAll('audio').forEach(a=> a.pause());
    const x = list[at];
    app.innerHTML = `<section class="u10-screen"><h3 class="u10-screen-title">${esc(x.title)}</h3><p class="u10-screen-hint">Optional practice.</p>${x.body()}</section>`;
    wireSay(); if(x.wire) x.wire();
    back.textContent = at ? '← Back' : '← Slides';
    next.textContent = at < list.length - 1 ? 'Next →' : 'Back to the slides';
    count.textContent = `Extra ${at + 1} / ${list.length}`;
    app.style.paddingBottom = `${extraNav.offsetHeight + 24}px`;
    window.scrollTo({top:0, behavior:'auto'});
  }
  back.onclick = ()=>{ if(at){ at--; paint(); } else closeExtras(true); };
  next.onclick = ()=>{ if(at < list.length - 1){ at++; paint(); } else closeExtras(true); };
  extraNav.hidden = false;
  document.body.classList.add('u10-inpart');
  paint();
}
function closeExtras(backToSlides){
  if(!extraNav || extraNav.hidden) return;
  stopSpeech(); stopTimer();
  app.innerHTML = ''; app.style.paddingBottom = '';
  extraNav.hidden = true;
  document.body.classList.remove('u10-inpart');
  if(backToSlides) Deck.start();
}

/* ===================== START ===================== */
wireCheckin();
document.getElementById('noCheckBtn').addEventListener('click', ()=> openSlides(linkedSection()));
if(restoreCheckinState() || new URLSearchParams(location.search).get('present') === '1') openSlides();
updateTopbarBadge();
