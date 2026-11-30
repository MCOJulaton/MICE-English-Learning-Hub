/* ===================== APP STATE =====================
   Check-in, progress records, saved answers and the voice, as in the other
   English for Communication units. The lesson itself is the slides (present.js):
   one screen for the projector, phones and iPads. This file also shows the
   optional "Extra practice" screens, which open from the slides. */
let unitState = {};
const app = document.getElementById('app');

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
const CHECKIN_STORAGE_KEY = 'efc_u1_checkin';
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

/* ===================== EXTRA PRACTICE SCREENS ===================== */
function timerRow(button, id, label, shown){ return `<div class="u1-timer-row"><button class="reveal-btn" id="${button}">${label}</button><span class="u1-timer" id="${id}">${shown}</span></div>`; }
function transcript(lines){ return lines.map(l=>`<p><b>${esc(l.who)}:</b> ${esc(l.say)}</p>`).join(''); }
const imgSrc = f => IMG + f;
function choiceList(attr, options){ return `<div class="choices" ${attr}>${options.map((o,i)=>`<button type="button" class="choice-btn" data-v="${i}"><span class="letter">${'ABC'[i]}</span> ${esc(o)}</button>`).join('')}</div>`; }
const FACT_VERB = {'I have ...':'have', 'I can ...':'can', 'I like ...':'like', 'I live ...':'live'};

/* Part number on the slides -> optional screens for that part. */
const EXTRAS = {
  1: [{
    title: 'Hello Mingle',
    body: ()=> `${stepsList(MINGLE.steps)}${chipRow(MINGLE.helpers)}${timerRow('mgTimerBtn', 'mgTimer', 'Start 3-minute timer', '3:00')}`,
    wire: ()=>{ const btn = document.getElementById('mgTimerBtn'), t = document.getElementById('mgTimer');
      btn.addEventListener('click', ()=>{ btn.disabled = true; runTimer(t, 180, ()=>{ btn.disabled = false; speak('Time is up! Please sit down.'); }); }); }
  }],
  2: [{
    title: 'What time is it?',
    body: ()=> `<div class="u1-cards">${GREETINGS_BY_TIME.map(g=>`<div class="u1-card"><img class="u1-card-photo" src="${imgSrc(g.img)}" alt="${esc(g.alt)}" loading="lazy"><div class="u1-card-main">${esc(g.say)}</div><div class="u1-card-sub">${esc(g.when)}</div>${sayBtn(g.say)}</div>`).join('')}</div><div class="rule-box"><b>Tip</b><p style="margin:8px 0 0;">${esc(GREETING_TIP)}</p></div>${TIME_QUIZ.map((q,i)=>`<div class="sit-card"><p class="u1-q">What do you say at ${esc(q.time)}?</p>${choiceList(`data-tq="${i}"`, q.options)}</div>`).join('')}`,
    wire: ()=>{ const done = new Set();
      document.querySelectorAll('#app [data-tq]').forEach(q=> q.addEventListener('click', e=>{
        const btn = e.target.closest('.choice-btn'), i = +q.dataset.tq; if(!btn || done.has(i)) return;
        done.add(i);
        const ok = +btn.dataset.v === TIME_QUIZ[i].correct;
        btn.classList.add(ok ? 'correct' : 'wrong'); if(!ok) q.children[TIME_QUIZ[i].correct].classList.add('correct');
        speak(TIME_QUIZ[i].options[TIME_QUIZ[i].correct]);
      })); }
  }],
  3: [{
    title: 'Kate asks questions',
    body: ()=> `<audio controls preload="none" src="${MEET_FRIEND.moreAudio}"></audio><div class="u1-transcript">${transcript(MEET_FRIEND.moreLines)}</div>`
  }],
  4: [{
    title: 'Put the words in order',
    body: ()=> BUILD_IT.map((b,i)=>`
    <div class="u1-build" id="bi${i}"${i ? ' hidden' : ''}>
      <p class="u1-count">Sentence ${i+1} of ${BUILD_IT.length}</p>
      <div class="u1-line" aria-live="polite"></div>
      <div class="u1-pool">${[...b.words].reverse().map(w=>`<button type="button" class="u1-word" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
      <div class="feedback u1-msg"></div>
      <div class="u1-build-actions"><button type="button" class="reveal-btn u1-undo">Start again</button>${i < BUILD_IT.length - 1 ? '<button type="button" class="startbtn u1-nextword" hidden>Next sentence →</button>' : ''}</div>
    </div>`).join(''),
    wire: ()=> BUILD_IT.forEach((b,i)=>{
      const box = document.getElementById('bi'+i);
      const line = box.querySelector('.u1-line'), msg = box.querySelector('.u1-msg'), buttons = [...box.querySelectorAll('.u1-word')], nx = box.querySelector('.u1-nextword');
      let picked = [];
      buttons.forEach(btn=> btn.addEventListener('click', ()=>{
        if(btn.disabled) return;
        btn.disabled = true; picked.push(btn.dataset.w); line.textContent = picked.join(' ');
        if(picked.length === b.words.length){
          const ok = picked.join(' ') === b.answer;
          line.classList.add(ok ? 'ok' : 'no');
          msg.className = 'feedback u1-msg show ' + (ok ? 'good' : 'meh');
          msg.textContent = ok ? 'Yes! Now say it.' : 'Not yet. Tap "Start again".';
          if(ok){ speak(b.answer); if(nx) nx.hidden = false; }
        }
      }));
      box.querySelector('.u1-undo').addEventListener('click', ()=>{ picked = []; line.textContent = ''; msg.className = 'feedback u1-msg'; msg.textContent = ''; line.classList.remove('ok','no'); buttons.forEach(x=> x.disabled = false); });
      if(nx) nx.addEventListener('click', ()=>{ box.hidden = true; document.getElementById('bi'+(i+1)).hidden = false; });
    })
  }, {
    title: 'Fun facts',
    body: ()=> `<div class="u1-bigframe">${esc(FUN_FACT_FRAME)}</div><div class="u1-bank">${WORD_BANK.map(g=>`<div class="u1-bank-group"><div class="u1-bank-title">${esc(g.group)}</div><div class="u1-bank-items">${g.items.map(it=>`<button type="button" class="u1-bank-chip" data-g="${esc(g.group)}" data-it="${esc(it)}">${esc(it)}</button>`).join('')}</div></div>`).join('')}</div><div class="u1-output" id="factOut" aria-live="polite">Tap a word above.</div>`,
    wire: ()=>{ const out = document.getElementById('factOut');
      document.querySelectorAll('#app .u1-bank-chip').forEach(c=> c.addEventListener('click', ()=>{ const s = `A fun fact about me: I ${FACT_VERB[c.dataset.g]} ${c.dataset.it}.`; out.textContent = s; speak(s); })); }
  }, {
    title: 'Game: True or False?',
    body: ()=>{ const facts = getS('facts', ['','','']), falseIdx = getS('falseIdx', '');
      return `${stepsList(TRUE_FALSE_GAME.steps)}${[0,1,2].map(i=>`<div class="u1-factrow"><span class="u1-factnum">${i+1}</span><input type="text" class="u1-input u1-fact" data-fact="${i}" value="${esc(facts[i])}" maxlength="60" placeholder="I have a cat." aria-label="Fact ${i+1}" autocomplete="off"><label class="u1-false"><input type="radio" name="falseOne" value="${i}"${String(falseIdx)===String(i) ? ' checked' : ''}> false</label></div>`).join('')}${chipRow(TRUE_FALSE_GAME.guessFrames)}`; },
    wire: ()=>{
      document.querySelectorAll('#app [data-fact]').forEach(inp=> inp.addEventListener('input', ()=>{ const f = getS('facts', ['','','']); f[+inp.dataset.fact] = inp.value; setS('facts', f); }));
      document.querySelectorAll('#app input[name="falseOne"]').forEach(r=> r.addEventListener('change', ()=> setS('falseIdx', r.value))); }
  }, {
    title: 'Sound tips',
    body: ()=>{ const contr = SOUND_TIPS.contractions.map(c=>`<div class="u1-contr"><span>${esc(c.full)}</span><b>→</b><span class="u1-short">${esc(c.short)}</span>${sayBtn(c.short)}</div>`).join('');
      const into = SOUND_TIPS.intonation.map(t=>`<div class="u1-into"><span class="u1-into-text">${esc(t.text)}</span><span class="u1-arrow ${t.arrow}">${t.arrow==='up' ? '↗' : '↘'}</span><span class="u1-into-note">${esc(t.note)}</span>${sayBtn(t.text)}</div>`).join('');
      return `<div class="u1-tip"><b>Short forms</b><p>${esc(SOUND_TIPS.contractionNote)}</p>${contr}</div><div class="u1-tip"><b>Important words</b><p>${esc(SOUND_TIPS.stress.note)}</p><div class="u1-stress">My <b>NAME</b> is Mai. ${sayBtn(SOUND_TIPS.stress.text)}</div></div><div class="u1-tip"><b>Up or down?</b>${into}</div>`; }
  }, {
    title: 'Echo Race',
    body: ()=> stepsList(ECHO_RACE.steps)
  }],
  6: [{
    title: 'Find Someone Who',
    body: ()=> `<p class="u1-step-hint">${esc(FIND_SOMEONE.intro)}</p><div class="u1-qalist">${FIND_SOMEONE.questions.map(q=>`<div class="u1-qa"><div class="u1-qa-q">${esc(q.q)} ${sayBtn(q.q)}</div><div class="u1-qa-a"><span>${esc(q.yes)}</span>${sayBtn(q.yes)}<span>${esc(q.no)}</span>${sayBtn(q.no)}</div></div>`).join('')}</div><div class="rule-box"><b>Rule</b><p style="margin:8px 0 0;">${esc(FIND_SOMEONE.rule)}</p></div>`
  }],
  7: [{
    title: 'Practice at home',
    body: ()=> `<p class="u1-step-hint">${esc(EXTRA.note)}</p><a class="startbtn u1-extra-link" href="${EXTRA.href}" target="_blank" rel="noopener">${esc(EXTRA.label)} →</a>`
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
    extraNav.className = 'u1-nav'; extraNav.setAttribute('aria-label','Extra practice');
    extraNav.innerHTML = `<button type="button" class="u1-nav-back">← Back</button>
      <div class="u1-nav-mid"><span class="u1-nav-count" aria-live="polite"></span></div>
      <button type="button" class="u1-nav-next">Next →</button>`;
    document.body.appendChild(extraNav);
  }
  const back = extraNav.querySelector('.u1-nav-back'), next = extraNav.querySelector('.u1-nav-next'), count = extraNav.querySelector('.u1-nav-count');
  function paint(){
    stopSpeech(); stopTimer(); app.querySelectorAll('audio').forEach(a=> a.pause());
    const x = list[at];
    app.innerHTML = `<section class="u1-step"><h3 class="u1-step-title">${esc(x.title)}</h3><p class="u1-step-hint">Optional practice.</p>${x.body()}</section>`;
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
  document.body.classList.add('u1-inpart');
  paint();
}
function closeExtras(backToSlides){
  if(!extraNav || extraNav.hidden) return;
  stopSpeech(); stopTimer();
  app.innerHTML = ''; app.style.paddingBottom = '';
  extraNav.hidden = true;
  document.body.classList.remove('u1-inpart');
  if(backToSlides) Deck.start();
}

/* ===================== START ===================== */
wireCheckin();
document.getElementById('noCheckBtn').addEventListener('click', ()=> openSlides(linkedSection()));
if(restoreCheckinState() || new URLSearchParams(location.search).get('present') === '1') openSlides();
updateTopbarBadge();
