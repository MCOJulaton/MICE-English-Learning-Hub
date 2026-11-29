/* ===================== CLASSROOM SLIDES (presentation mode) =====================
   A full screen, one idea per screen view of Unit 2 for the projector. It uses
   the same content as the student lesson (data.js). It never asks for a check-in
   and never records or sends anything. Teachers only (js/teacher-lock.js): open
   it with any [data-present] button or with ?present=1 on the address.
   Keys: right/left arrows, space, Page Up/Down (presentation clickers), Home,
   End, F for full screen, Escape to close. */
(function(){
  'use strict';
  const PARTS = ['Start','Warm-up','Pattern','Listen','Say it','Open & close','Spin','Speak','Show'];
  let slides = null, index = 0, root = null, timer = null, audio = null, opener = null, lastSpin = -1;

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const list = items => `<ol class="pr-steps">${items.map(s=>`<li>${h(s)}</li>`).join('')}</ol>`;
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const clock = sec => `<div class="pr-timer" data-seconds="${sec}"><span class="pr-time">${fmtTime(sec)}</span><button type="button" class="pr-btn" data-timer="go">Start</button><button type="button" class="pr-btn ghost" data-timer="reset">Reset</button></div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const choices = (options, correct) => `<div class="pr-choices">${options.map((o,i)=>`<div class="pr-choice${i===correct ? ' key' : ''}"><b>${'ABC'[i]}</b><span>${h(o)}</span></div>`).join('')}</div>`;
  const reveal = '<div class="pr-row"><button type="button" class="pr-btn" data-reveal>Show answer</button></div>';
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const noted = items => `<div class="pr-noted">${items.map(l=>`<button type="button" data-say="${h(l.say)}"><span>${h(l.say)}</span><small>${h(l.note)}</small></button>`).join('')}</div>`;
  const chat = (lines, moves) => `<div class="pr-chat">${lines.map(l=>`<p class="${l.who === 'B' ? 'b' : 'a'}"><b>${l.who}</b><span>${h(l.text)}</span>${moves && (l.move || l.role) ? `<em>${h(l.move || ROLE_LABEL[l.role])}</em>` : ''}</p>`).join('')}</div>`;
  const quizGrid = (items, title) => `<div class="pr-quiz">${items.map(q=>`<div><p>${h(title(q))}</p>${q.options.map((o,i)=>`<span class="${i===q.correct ? 'key' : ''}">${h(o)}</span>`).join('')}</div>`).join('')}</div>${reveal}`;
  const helpGrid = small => `<div class="pr-help${small ? ' small' : ''}">${HELP.map(g=>`<div><b>${h(g.head)}</b>${g.items.map(x=>`<span>${h(x)}</span>`).join('')}</div>`).join('')}</div>`;

  function build(){
    const out = [];
    const add = (part, title, body, extra) => out.push(Object.assign({part, title, body}, extra || {}));

    add(0, 'Let’s chat!', `<div class="pr-hero">${img('efc-u2-cover.jpg','Two students chatting on campus')}<p class="pr-big">Unit 2: Small talk</p></div>`);
    add(0, 'Today you can', `${list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`);
    add(0, 'Today’s speaking task', `${list(CHAT_TASK.steps)}<p class="pr-note">${h(CHAT_TASK.how)}</p>`, {tight:true});

    add(1, 'Stand Up, Sit Down', list(STAND_UP.steps), {tight:true});
    add(1, 'Five sentences', `${frames(STAND_UP.sentences)}${chips(STAND_UP.helpers)}`, {tight:true});

    add(2, 'Ask, Answer, Add, Ask back', `<div class="pr-pattern">${PATTERN.map((p,i)=>`<button type="button" data-say="${h(p.ex)}"><i>${i+1}</i><b>${h(p.name)}</b><span>${h(p.ex)}</span></button>`).join('')}</div>`);
    add(2, 'Model chat', `${chat(MODEL_CHAT, true)}<div class="pr-row"><button type="button" class="pr-btn" data-chat="model">${icon('play',{size:22})} Hear the chat</button></div>`, {tight:true});
    add(2, 'Safe topics', `<p class="pr-big">Good for a first chat? Green or red?</p><div class="pr-topics">${SAFE_TOPICS.map((x,i)=>`<button type="button" data-safe="${i}">${h(x.t)}<small>&nbsp;</small></button>`).join('')}</div><p class="pr-note">${h(SAFE_NOTE)}</p>`, {tight:true});
    add(2, 'Questions', `<div class="pr-two">${QUESTION_BANK.map(g=>`<div><p class="pr-big">${h(g.head)}</p>${g.items.map(it=>`<button type="button" class="pr-qa" data-say="${h(it.q)}"><span>${h(it.q)}</span><small>${h(it.short)}</small></button>`).join('')}</div>`).join('')}</div>`, {tight:true});
    add(2, 'Which question?', quizGrid(PICK_QUESTION, q=>q.goal), {tight:true});
    add(2, 'Add an idea', `<p class="pr-big">Give one more idea.</p>${chips(ADD_MENU.items)}<p class="pr-huge small">${h(ADD_MENU.example)}</p>`);
    add(2, 'Reactions', noted(REACTIONS), {tight:true});
    add(2, 'Me too or Me neither?', `<div class="pr-quiz four">${ME_TOO_QUIZ.map(q=>`<div><p>"${h(q.line)}"</p>${q.options.map((o,i)=>`<span class="${i===q.correct ? 'key' : ''}">${h(o)}</span>`).join('')}</div>`).join('')}</div>${reveal}`, {tight:true});

    ['a','b'].forEach((k,n)=> add(3, `Chat ${k.toUpperCase()}`, `${play(`data-chat="${k}"`)}<p class="pr-big">Friendly or awkward?</p><div class="pr-answer"><p class="pr-huge small">${n ? 'Friendly' : 'Awkward'}</p></div>${reveal}`));
    add(3, 'What is better?', `<div class="pr-two wideleft">${chat(CHAT_B, true)}<div class="pr-answer">${list(BETTER)}</div></div>${reveal}`, {tight:true});
    add(3, 'Food chat', `${play('data-chat="food"')}<p class="pr-big">Listen. Hear one line:</p><div class="pr-row">${CHATS[0].lines.map((l,i)=>`<button type="button" class="pr-num" data-line="${i}">${i+1}</button>`).join('')}</div>`);
    CHATS[0].tasks.forEach((task,i)=>{ const l = CHATS[0].lines[task.correct]; add(3, `Food chat: question ${i+1}`, `<p class="pr-huge small">${h(task.q)}</p><div class="pr-row">${CHATS[0].lines.map((x,k)=>`<button type="button" class="pr-num" data-line="${k}">${k+1}</button>`).join('')}</div><div class="pr-answer"><p class="pr-big">Line ${task.correct+1}: ${h(l.who)}: ${h(l.text)}</p></div>${reveal}`); });
    REACTION_LISTEN.forEach((r,i)=> add(3, `Reaction ${i+1}`, `${play(`data-react="${i}"`, 'Listen')}${choices(r.options, r.correct)}${reveal}<p class="pr-said pr-after">${h(r.say)}</p>`));

    add(4, 'Voice up and down', `<div class="pr-noted">${SOUND_TIPS.intonation.map(x=>`<button type="button" data-say="${h(x.text)}"><span>${h(x.text)} ${x.arrow==='up' ? '↗' : '↘'}</span><small>${h(x.note)}</small></button>`).join('')}</div>`);
    add(4, 'Say it', frames(LADDER_CHAT));
    add(4, 'Fewer words', `<div class="pr-keys"><span>ASK</span><span>ANSWER</span><span>ADD</span><span>ASK BACK</span><span>REACT</span></div><p class="pr-big">Chat with a partner.</p>${clock(120)}`);
    add(4, 'No words', `<p class="pr-huge">Chat with your partner.</p><p class="pr-note">It is OK to ask for help.</p>${clock(60)}`);
    add(4, 'Because Bridge', `${frames(BECAUSE)}<p class="pr-note">"Because" gives a reason. It is one way to add.</p>`, {tight:true});
    add(4, 'Complete the bridge', `${frames(BRIDGE)}${chips(BRIDGE_WORDS)}`, {tight:true});

    add(5, 'Open', noted(OPEN_CLOSE.open));
    add(5, 'Close', noted(OPEN_CLOSE.close));
    add(5, 'Ask for help', noted(RESCUE), {tight:true});
    add(5, 'What do you say?', quizGrid(OC_QUIZ, q=>q.q), {tight:true});
    add(5, 'Partner practice', `${list(OC_PRACTICE.steps)}${clock(60)}`, {tight:true});

    add(6, 'Spin & Talk', list(SPIN_RULES));
    add(6, 'Help slide', helpGrid(false), {tight:true});
    ROUNDS.forEach((r,i)=> add(6, `Round ${i+1}`, `<p class="pr-note top">${h(r.note)}</p><div class="pr-spin"><div class="pr-card" data-card aria-live="polite"><span>Press Spin.</span></div><button type="button" class="pr-btn" data-spin="${i}">Spin</button></div>${clock(r.sec)}${r.help ? helpGrid(true) : '<p class="pr-huge small">Open. Chat. Close.</p>'}`, {tight:true}));

    add(7, CHAT_TASK.title, `<div class="pr-points">${PEER_CHECKLIST.map((c,i)=>`<p><b>${i+1}</b><span>${h(c)}</span></p>`).join('')}</div><p class="pr-note">About 2 minutes. No paper.</p>`, {tight:true});
    add(7, 'Record and privacy', `<div class="pr-two privacy"><div><p class="pr-big">Record</p>${list(RECORD_STEPS)}</div><div class="pr-box"><p class="pr-big">Your privacy</p>${PRIVACY.map(x=>`<p>${h(x)}</p>`).join('')}</div></div>`, {tight:true});
    add(7, 'Groups of three', list(TRIO));
    add(7, 'Speaking timer', `<p class="pr-big">Live: wait for your teacher. Video: film, then change.</p><div class="pr-bigclock">${clock(120)}</div><div class="pr-row"><button type="button" class="pr-btn ghost on" data-secs="120">2 people: 2 minutes</button><button type="button" class="pr-btn ghost" data-secs="180">3 people: 3 minutes</button></div>`);

    add(8, 'Check yourself', `${list(CAN_DO)}<p class="pr-note">Yes! &nbsp;·&nbsp; Almost &nbsp;·&nbsp; Not yet</p>`);
    add(8, 'Exit ticket', `${list(['Go to slide 46 on your screen.','Answer two questions.','Choose a number from 1 to 5.','Tap "Send my exit ticket".'])}${clock(300)}`);
    add(8, 'Goodbye', `<p class="pr-huge">Nice talking to you!</p><p class="pr-big">Video? Send it to your teacher on LINE before 6:00 p.m. today.</p><p class="pr-note">Not to the OpenChat.</p>`);
    return out;
  }

  function stopAll(){
    if(timer){ clearInterval(timer); timer = null; }
    if(audio){ audio.pause(); audio = null; }
    if(typeof stopSpeech === 'function') stopSpeech();
  }

  /* Wide screens (projector, laptop): every slide is laid out on one 1600 x 760
     canvas and scaled to fit, so it looks the same on any 16:9 screen. */
  function fit(){
    if(!root) return;
    const wide = root.clientWidth / root.clientHeight >= 1.25;
    root.classList.toggle('wide', wide);
    const stage = root.querySelector('.pr-stage'), slide = stage.querySelector('.pr-slide');
    if(slide) slide.style.transform = wide ? `translate(-50%,-50%) scale(${Math.min(stage.clientWidth / 1600, stage.clientHeight / 760)})` : '';
  }

  function show(i){
    stopAll();
    index = Math.max(0, Math.min(slides.length - 1, i));
    try{ sessionStorage.setItem('efc_u2_slide', String(index)); }catch(e){}
    const s = slides[index];
    const stage = root.querySelector('.pr-stage');
    stage.innerHTML = `<section class="pr-slide${s.tight ? ' tight' : ''}${s.cls ? ' ' + s.cls : ''}" aria-labelledby="prTitle"><h2 id="prTitle">${h(s.title)}</h2>${s.body}</section>`;
    stage.scrollTop = 0;
    fit();
    root.querySelector('.pr-count').textContent = `Slide ${index + 1} / ${slides.length}`;
    root.querySelector('[data-nav="prev"]').disabled = index === 0;
    root.querySelector('[data-nav="next"]').disabled = index === slides.length - 1;
    root.querySelectorAll('.pr-part').forEach((el, p)=>{
      const mine = slides.map((x,k)=>x.part===p ? k : -1).filter(k=>k>=0);
      const done = mine.filter(k=>k<=index).length / mine.length;
      el.querySelector('i').style.width = `${Math.round(done*100)}%`;
      el.classList.toggle('now', s.part === p);
    });
  }

  function onClick(e){
    const t = e.target.closest('button'); if(!t || !root.contains(t)) return;
    const slide = root.querySelector('.pr-slide');
    if(t.dataset.nav === 'prev') return show(index - 1);
    if(t.dataset.nav === 'next') return show(index + 1);
    if(t.dataset.nav === 'close') return close();
    if(t.dataset.nav === 'full') return fullScreen();
    if(t.dataset.part !== undefined) return show(slides.findIndex(x => x.part === +t.dataset.part));
    const d = t.dataset;
    if(d.say !== undefined){ speak(d.say); t.classList.add('open'); }
    if(d.chat){ speakChat({a:CHAT_A, b:CHAT_B, model:MODEL_CHAT, food:CHATS[0].lines}[d.chat]); }
    if(d.line !== undefined){ const l = CHATS[0].lines[+d.line]; speak(l.text, VOICE[l.who]); }
    if(d.react !== undefined){ const r = REACTION_LISTEN[+d.react]; speak(r.say, {pitch:r.pitch}); }
    if(d.reveal !== undefined){ const on = slide.classList.toggle('shown'); t.textContent = on ? 'Hide answer' : 'Show answer'; }
    if(d.safe !== undefined){ const ok = SAFE_TOPICS[+d.safe].ok; t.classList.add(ok ? 'yes' : 'care'); t.querySelector('small').textContent = ok ? 'Good to start' : 'Be careful'; }
    if(d.spin !== undefined){
      let i; do { i = Math.floor(Math.random()*SPIN_TOPICS.length); } while(i === lastSpin);
      lastSpin = i; const s = SPIN_TOPICS[i];
      slide.querySelector('[data-card]').innerHTML = `<b>${h(s.topic)}</b><span>${h(s.q)}</span>`; speak(s.q);
    }
    if(d.secs){
      if(timer){ clearInterval(timer); timer = null; }
      const box = slide.querySelector('.pr-timer'); box.dataset.seconds = d.secs; delete box.dataset.left; box.classList.remove('over');
      box.querySelector('.pr-time').textContent = fmtTime(+d.secs); box.querySelector('[data-timer="go"]').textContent = 'Start';
      slide.querySelectorAll('[data-secs]').forEach(x=>x.classList.toggle('on', x === t));
    }
    if(t.dataset.timer){
      const box = t.closest('.pr-timer'), out = box.querySelector('.pr-time'), go = box.querySelector('[data-timer="go"]');
      const total = +box.dataset.seconds;
      let left = box.dataset.left === undefined ? total : +box.dataset.left;
      if(t.dataset.timer === 'reset'){ clearInterval(timer); timer = null; delete box.dataset.left; out.textContent = fmtTime(total); go.textContent = 'Start'; box.classList.remove('over'); return; }
      if(timer){ clearInterval(timer); timer = null; go.textContent = 'Start'; return; }
      if(left <= 0) left = total;
      box.classList.remove('over'); go.textContent = 'Pause';
      timer = setInterval(()=>{
        left--; box.dataset.left = left; out.textContent = fmtTime(Math.max(left,0));
        if(left <= 0){ clearInterval(timer); timer = null; go.textContent = 'Start'; box.classList.add('over'); speak('Time is up!'); }
      }, 1000);
    }
  }

  function onKey(e){
    if(!root) return;
    const onControl = e.target.closest && e.target.closest('button, input, textarea');
    if(e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)){ e.preventDefault(); show(index + 1); }
    else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); show(index - 1); }
    else if(e.key === 'Home'){ e.preventDefault(); show(0); }
    else if(e.key === 'End'){ e.preventDefault(); show(slides.length - 1); }
    else if(e.key === 'f' || e.key === 'F'){ e.preventDefault(); fullScreen(); }
    else if(e.key === 'Escape' && !document.fullscreenElement){ e.preventDefault(); close(); }
    else if(e.key === 'Tab'){
      const f = [...root.querySelectorAll('button:not([disabled])')]; if(!f.length) return;
      const first = f[0], last = f[f.length-1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }

  function fullScreen(){
    if(document.fullscreenElement) return document.exitFullscreen();
    if(root.requestFullscreen) root.requestFullscreen().catch(()=>{});
  }

  /* ----- Teachers only: the slides need the Teacher Dashboard sign-in ----- */
  let asking = false, lockBox = null;
  function lockScreen(html){
    if(!lockBox){
      lockBox = document.createElement('div');
      lockBox.className = 'pr-lock'; lockBox.setAttribute('role','dialog'); lockBox.setAttribute('aria-modal','true'); lockBox.setAttribute('aria-label','Teachers only');
      lockBox.addEventListener('click', e=>{
        const b = e.target.closest('[data-lock]'); if(!b) return;
        closeLock(); if(b.dataset.lock === 'again') open();
      });
      document.body.appendChild(lockBox); document.body.classList.add('pr-open');
    }
    lockBox.innerHTML = `<div class="pr-lockbox">${html}</div>`;
  }
  function closeLock(){ if(!lockBox) return; lockBox.remove(); lockBox = null; document.body.classList.remove('pr-open'); }
  async function open(){
    if(root || asking) return;
    asking = true; opener = document.activeElement;
    lockScreen('<h2>Teachers only</h2><p>Checking your sign-in...</p>');
    let ok = false, failed = false;
    try{
      ok = await Promise.race([window.TeacherLock.isTeacher(), new Promise((res, rej)=> setTimeout(()=> rej(new Error('slow')), 12000))]);
    }catch(e){ failed = true; }
    asking = false;
    if(!lockBox) return;
    if(ok){ closeLock(); return start(); }
    const link = window.TeacherLock && window.TeacherLock.dashboard || '../../../teacher/index.html';
    lockScreen(`<h2>Teachers only</h2><p>${failed ? 'We could not check your sign-in. Check the internet, then try again.' : 'Sign in on the Teacher Dashboard first. Then come back here.'}</p>
      <a class="pr-btn" href="${h(link)}" target="_blank" rel="noopener">Teacher sign in</a>
      <button type="button" class="pr-btn ghost" data-lock="again">Try again</button>
      <button type="button" class="pr-btn ghost" data-lock="back">Back to the lesson</button>`);
    lockBox.querySelector('[data-lock="back"]').focus();
  }

  function start(){
    if(root) return;
    slides = slides || build();
    root = document.createElement('div');
    root.className = 'pr';
    root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label','Unit 2 classroom slides');
    root.innerHTML = `
      <nav class="pr-progress" aria-label="Lesson parts">${PARTS.map((p,i)=>`<button type="button" class="pr-part" data-part="${i}"><span>${p}</span><u><i></i></u></button>`).join('')}</nav>
      <div class="pr-stage"></div>
      <div class="pr-controls">
        <button type="button" class="pr-btn ghost" data-nav="close" aria-label="Close">✕<span class="pr-lbl"> Close</span></button>
        ${document.documentElement.requestFullscreen ? '<button type="button" class="pr-btn ghost" data-nav="full">Full screen</button>' : ''}
        <span class="pr-count" aria-live="polite"></span>
        <button type="button" class="pr-btn ghost" data-nav="prev" aria-label="Previous">←<span class="pr-lbl"> Previous</span></button>
        <button type="button" class="pr-btn" data-nav="next">Next →</button>
      </div>`;
    document.body.appendChild(root);
    document.body.classList.add('pr-open');
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', fit); document.addEventListener('fullscreenchange', fit);
    let saved = 0; try{ saved = +sessionStorage.getItem('efc_u2_slide') || 0; }catch(e){}
    show(saved);
    root.querySelector('[data-nav="next"]').focus();
  }

  function close(){
    stopAll();
    if(document.fullscreenElement) document.exitFullscreen();
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', fit); document.removeEventListener('fullscreenchange', fit);
    root.remove(); root = null;
    document.body.classList.remove('pr-open');
    if(opener && opener.focus) opener.focus();
  }

  document.addEventListener('click', e=>{ if(e.target.closest && e.target.closest('[data-present]')){ e.preventDefault(); open(); } });
  window.addEventListener('load', ()=>{ if(new URLSearchParams(location.search).get('present') === '1') open(); });
  window.openPresentation = open;
  /* The student screens ask for the board's slide number and part name. */
  window.efcSlideNo = title => { slides = slides || build(); return slides.findIndex(s => s.title === title) + 1; };
  window.efcPartName = n => PARTS[n];
})();
