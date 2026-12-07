/* ===================== UNIT 2 SLIDES =====================
   The lesson itself. The projector, phones and iPads show these same slides
   (engine: js/lesson-slides.js). Content comes from data.js. check() below turns
   what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Warm-up','Pattern','Listen','Say it','Open & close','Spin','Speak','Show'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5b:5, s5:6, s6:7, s7:8};
  let lastSpin = -1;

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const noted = items => `<div class="pr-noted">${items.map(l=>`<button type="button" data-say="${h(l.say)}"><span>${h(l.say)}</span><small>${h(l.note)}</small></button>`).join('')}</div>`;
  const chat = (lines, moves) => `<div class="pr-chat">${lines.map(l=>`<p class="${l.who === 'B' ? 'b' : 'a'}"><b>${l.who}</b><span>${h(l.text)}</span>${moves && (l.move || l.role) ? `<em>${h(l.move || ROLE_LABEL[l.role])}</em>` : ''}</p>`).join('')}</div>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const helpGrid = small => `<div class="pr-help${small ? ' small' : ''}">${HELP.map(g=>`<div><b>${h(g.head)}</b>${g.items.map(x=>`<span>${h(x)}</span>`).join('')}</div>`).join('')}</div>`;
  const AB = ['Friendly', 'Awkward'];
  const foodNumbers = CHAT => CHAT.lines.map((l,i)=>String(i+1));

  function build(add, W){
    add(0, 'Let’s chat!', `<div class="pr-hero">${img('efc-u2-cover.jpg','Two students chatting on campus')}<p class="pr-big">Unit 2: Small talk</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`);
    add(0, 'Today’s speaking task', `${W.list(CHAT_TASK.steps)}<p class="pr-note">${h(CHAT_TASK.how)}</p>`, {tight:true});

    add(1, 'Stand Up, Sit Down', W.list(STAND_UP.steps), {tight:true});
    add(1, 'Five sentences', `${frames(STAND_UP.sentences)}${chips(STAND_UP.helpers)}<div class="pr-row">${W.done('s1','We played the game')}</div>`, {tight:true, cls:'five'});

    add(2, 'Ask, Answer, Add, Ask back', `<div class="pr-pattern">${PATTERN.map((p,i)=>`<button type="button" data-say="${h(p.ex)}"><i>${i+1}</i><b>${h(p.name)}</b><span>${h(p.ex)}</span></button>`).join('')}</div>`);
    add(2, 'Model chat', `${chat(MODEL_CHAT, true)}<div class="pr-row"><button type="button" class="pr-btn" data-chat="model">${icon('play',{size:22})} Hear the chat</button></div>`, {tight:true});
    add(2, 'Safe topics', `<p class="pr-big">Good for a first chat? Green or red?</p><div class="pr-topics">${SAFE_TOPICS.map((x,i)=>`<button type="button" data-safe="${i}">${h(x.t)}<small>&nbsp;</small></button>`).join('')}</div><p class="pr-note">${h(SAFE_NOTE)}</p>`, {tight:true});
    add(2, 'Questions', `<div class="pr-two">${QUESTION_BANK.map(g=>`<div><p class="pr-big">${h(g.head)}</p>${g.items.map(it=>`<button type="button" class="pr-qa" data-say="${h(it.q)}"><span>${h(it.q)}</span><small>${h(it.short)}</small></button>`).join('')}</div>`).join('')}</div>`, {tight:true});
    add(2, 'Which question?', quizGrid('pq', PICK_QUESTION, q=>q.goal) + W.reveal(), {tight:true});
    add(2, 'Add an idea', `<p class="pr-big">Give one more idea.</p>${chips(ADD_MENU.items)}<p class="pr-huge small">${h(ADD_MENU.example)}</p>`);
    add(2, 'Reactions', noted(REACTIONS), {tight:true});
    add(2, 'Me too or Me neither?', quizGrid('mt', ME_TOO_QUIZ, q=>`"${q.line}"`, 'four') + W.reveal(), {tight:true});

    ['a','b'].forEach((k,n)=> add(3, `Chat ${k.toUpperCase()}`, `${play(`data-chat="${k}"`)}<p class="pr-big">Friendly or awkward?</p>${W.choices(`ab${n}`, AB, n ? 0 : 1, 'two', false)}${W.reveal()}`));
    add(3, 'What is better?', `<div class="pr-two wideleft">${chat(CHAT_B, true)}<div class="pr-answer">${W.list(BETTER)}</div></div>${W.reveal()}`, {tight:true});
    add(3, 'Food chat', `${play('data-chat="food"')}<p class="pr-big">Tap a number to hear one line.</p><div class="pr-row">${CHATS[0].lines.map((l,i)=>`<button type="button" class="pr-num" data-line="${i}">${i+1}</button>`).join('')}</div>`);
    CHATS[0].tasks.forEach((task,i)=>{ const l = CHATS[0].lines[task.correct]; add(3, `Food chat: question ${i+1}`, `<p class="pr-huge small">${h(task.q)}</p>${W.choices(`ft${i}`, foodNumbers(CHATS[0]), task.correct, 'nums', false)}<div class="pr-answer"><p class="pr-big">Line ${task.correct+1}: ${h(l.who)}: ${h(l.text)}</p></div><div class="pr-row"><button type="button" class="pr-btn ghost" data-chat="food">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`); });
    REACTION_LISTEN.forEach((r,i)=> add(3, `Reaction ${i+1}`, `${play(`data-react="${i}"`, 'Listen')}${W.choices(`rl${i}`, r.options.map(h), r.correct)}${W.reveal()}<p class="pr-said pr-after">${h(r.say)}</p>`));

    add(4, 'Voice up and down', `<div class="pr-noted">${SOUND_TIPS.intonation.map(x=>`<button type="button" data-say="${h(x.text)}"><span>${h(x.text)} ${x.arrow==='up' ? '↗' : '↘'}</span><small>${h(x.note)}</small></button>`).join('')}</div>`);
    add(4, 'Say it', `${frames(LADDER_CHAT)}<div class="pr-row">${W.done('L1','I said it out loud')}</div>`);
    add(4, 'Fewer words', `<div class="pr-keys"><span>ASK</span><span>ANSWER</span><span>ADD</span><span>ASK BACK</span><span>REACT</span></div><p class="pr-big">Chat with a partner.</p>${W.clock(120)}<div class="pr-row">${W.done('L3','I said it from the key words')}</div>`);
    add(4, 'No words', `<p class="pr-huge">Chat with your partner.</p><p class="pr-note">It is OK to ask for help.</p>${W.clock(60)}<div class="pr-row">${W.done('L4','I chatted with no paper')}</div>`);
    add(4, 'Because Bridge', `${frames(BECAUSE)}<p class="pr-note">"Because" gives a reason. It is one way to add.</p>`, {tight:true});
    add(4, 'Complete the bridge', `<div class="pr-bridge">${BRIDGE.map((b,i)=>W.field(`bridge.${i}`, b.replace(' ___.',''), 'your idea', 40)).join('')}</div>${chips(BRIDGE_WORDS)}`, {tight:true});

    add(5, 'Open', noted(OPEN_CLOSE.open));
    add(5, 'Close', noted(OPEN_CLOSE.close), {tight:true});
    add(5, 'Ask for help', noted(RESCUE), {tight:true});
    add(5, 'What do you say?', quizGrid('oc', OC_QUIZ, q=>q.q) + W.reveal(), {tight:true});
    add(5, 'Partner practice', `${W.list(OC_PRACTICE.steps)}${W.clock(60)}<div class="pr-row">${W.done('s5bp','We practiced')}</div>`, {tight:true});

    add(6, 'Spin & Talk', W.list(SPIN_RULES));
    add(6, 'Help slide', helpGrid(false), {tight:true});
    ROUNDS.forEach((r,i)=> add(6, `Round ${i+1}`, `<p class="pr-note top">${h(r.note)}</p><div class="pr-spin"><div class="pr-card" data-card aria-live="polite"><span>Press Spin.</span></div><button type="button" class="pr-btn" data-spin="${i}">Spin</button>${W.done(`r${i}`,'Round done')}</div>${W.clock(r.sec)}${r.help ? helpGrid(true) : '<p class="pr-huge small">Open. Chat. Close.</p>'}`, {tight:true}));

    add(7, CHAT_TASK.title, `<div class="pr-points">${PEER_CHECKLIST.map((c,i)=>`<p><b>${i+1}</b><span>${h(c)}</span></p>`).join('')}</div><p class="pr-note">One partner. Your own topic. 2 to 3 minutes. No script. No notes.</p>`, {tight:true});
    add(7, 'Model video: start', `<p class="pr-note top">A is Mai. B is Nok. They chose music. You choose your own topic.</p>${chat(MODEL_VIDEO_1, true)}<div class="pr-row"><button type="button" class="pr-btn" data-chat="video1">Listen</button></div>`, {tight:true});
    add(7, 'Model video: finish', `<p class="pr-note top">Same chat, next part. Remember it. Do not read it.</p>${chat(MODEL_VIDEO_2, true)}<div class="pr-row"><button type="button" class="pr-btn" data-chat="video2">Listen</button></div>`, {tight:true});
    add(7, 'Record and send', `<div class="pr-two privacy"><div>${W.list(RECORD_STEPS)}</div><div class="pr-box">${RECORD_REMEMBER.map(x=>`<p class="pr-big">${h(x)}</p>`).join('')}</div></div>`, {tight:true});
    add(7, 'Speaking timer', `${W.tabs([['time','Timer'], ['check','Partner checklist']])}
      <div data-view="time"><p class="pr-big">Practice for 30 minutes. Then film your chat (2 to 3 minutes).</p><div class="pr-bigclock">${W.clock(1800)}</div><div class="pr-row"><button type="button" class="pr-btn ghost on" data-secs="1800">Practice: 30 minutes</button><button type="button" class="pr-btn ghost" data-secs="180">Video: up to 3 minutes</button></div></div>
      <div data-view="check" hidden><p class="pr-big">Your classmate watches and checks.</p>${W.checks('peer', PEER_CHECKLIST)}</div>
      <div class="pr-row">${W.done('s6','We finished the task')}</div>`, {tight:true, cls:'speak'});

    add(8, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(8, 'Exit ticket', `<div class="pr-exit">
        <div>${EXIT_CFG.questions.map((q,i)=>`<p class="pr-label">${i+1}. ${h(q.q)}</p>${W.choices(`ex${i}`, q.options.map(h), q.correct, 'stack')}`).join('')}</div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(8, 'Goodbye', `<p class="pr-huge">Nice talking to you!</p><p class="pr-big">Send your video to our OpenChat after your 30 minutes of practice.</p><p class="pr-note">No script. No notes.</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: two questions, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const exitRight = () => EXIT_CFG.questions.filter((q,i)=> LessonSlides.answer('ex'+i).v === q.correct).length;
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const answered = EXIT_CFG.questions.every((q,i)=> LessonSlides.answer('ex'+i).v !== undefined);
    const missing = !answered ? 'Answer the two questions.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    const right = exitRight(), all = EXIT_CFG.questions.length;
    why.textContent = !x.sent ? missing : right === all
      ? (x.conf >= 3 ? 'Thank you! Your exit ticket is sent. Well done.' : 'Thank you! Your answers are right. Practice a little more to feel confident.')
      : 'Thank you! Your exit ticket is sent. Look at the green answers and practice them at home.';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const all = getS('ans', {});
    EXIT_CFG.questions.forEach((q,i)=>{ all['ex'+i] = Object.assign({}, all['ex'+i], {done:true}); });
    setS('ans', all);
    const score = `${exitRight()}/${EXIT_CFG.questions.length} | confidence ${x.conf}/5`;
    const note = x.note.trim() ? `Still hard: ${x.note.trim()}` : '';
    /* The progress Sheet keeps the score column, so the note also goes there as its own record. */
    if(note) sendGranularRecord('Exit note', {score: note});
    markActivityComplete('exit', {score, answers: note});
    deck.paint();
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  function check(){
    const done = getS('done', []);
    if(done.includes('s1')) markActivityComplete('s1', {completionStatus:'reached'});
    if(allDone('mt', ME_TOO_QUIZ)) markActivityComplete('s2', {score:`Me too ${rightCount('mt', ME_TOO_QUIZ)}/${ME_TOO_QUIZ.length} | Questions ${rightCount('pq', PICK_QUESTION)}/${PICK_QUESTION.length}`});
    const food = CHATS[0].tasks;
    if(allDone('ft', food) && allDone('rl', REACTION_LISTEN)) markActivityComplete('s3', {score:`${rightCount('ft', food) + rightCount('rl', REACTION_LISTEN)}/${food.length + REACTION_LISTEN.length}`});
    if(['L1','L3','L4'].every(k=>done.includes(k))) markActivityComplete('s4', {completionStatus:'completed'});
    if(allDone('oc', OC_QUIZ) && done.includes('s5bp')) markActivityComplete('s5b', {score:`${rightCount('oc', OC_QUIZ)}/${OC_QUIZ.length}`});
    if(ROUNDS.filter((r,i)=>done.includes('r'+i)).length >= 2) markActivityComplete('s5', {completionStatus:'reached'});
    if(done.includes('s6')) markActivityComplete('s6', {score:`${getS('peer', []).length}/${PEER_CHECKLIST.length} | questions ${getS('counts', [0,0,0,0])[0]}`});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s7', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  function click(t, slide, deck){
    const d = t.dataset;
    const nok = lines => lines.map(l => l.who === 'B' ? {who:'C', text:l.text} : l);
    if(d.chat){ speakChat({a:CHAT_A, b:CHAT_B, model:MODEL_CHAT, food:CHATS[0].lines, video1:nok(MODEL_VIDEO_1), video2:nok(MODEL_VIDEO_2)}[d.chat]); return true; }
    if(d.line !== undefined){ const l = CHATS[0].lines[+d.line]; speak(l.text, VOICE[l.who]); return true; }
    if(d.react !== undefined){ const r = REACTION_LISTEN[+d.react]; speak(r.say, {pitch:r.pitch}); return true; }
    /* A number on a food chat question is the choice, and also plays that line. */
    if(d.pick !== undefined && t.closest('.nums')){ const l = CHATS[0].lines[+d.pick]; speak(l.text, VOICE[l.who]); return false; }
    if(d.safe !== undefined){ const ok = SAFE_TOPICS[+d.safe].ok; t.classList.add(ok ? 'yes' : 'care'); t.querySelector('small').textContent = ok ? 'Good to start' : 'Be careful'; return true; }
    if(d.spin !== undefined){
      let i; do { i = Math.floor(Math.random()*SPIN_TOPICS.length); } while(i === lastSpin);
      lastSpin = i; const s = SPIN_TOPICS[i];
      slide.querySelector('[data-card]').innerHTML = `<b>${h(s.topic)}</b><span>${h(s.q)}</span>`; speak(s.q); return true;
    }
    if(d.conf){ const x = exitData(); if(!x.sent){ x.conf = +d.conf; setS('exitData', x); exitPaint(slide); } return true; }
    if(d.send !== undefined){ exitSend(slide, deck); return true; }
    return false;
  }
  function input(el, slide){
    if(el.id !== 'exitNote') return;
    const x = exitData(); if(x.sent) return;
    x.note = el.value; setS('exitData', x); exitPaint(slide);
  }

  /* Called every time a slide is shown or something on it changes. */
  function draw(sl){
    const total = sl.querySelector('[data-total]');
    if(total){ const v = Object.values(getS('can', {})); total.textContent = v.length ? `Your score: ${v.reduce((a,b)=>a+b,0)} / ${CAN_DO.length*3}` : ''; }
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u2', label:'Unit 2 slides', parts:PARTS, refreshPart:3, build, check, click, input, draw,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
