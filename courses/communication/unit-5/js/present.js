/* ===================== UNIT 5 SLIDES =====================
   The lesson itself. The projector, phones and iPads show these same slides
   (engine: js/lesson-slides.js). Content comes from data.js. check() below turns
   what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Warm-up','Words','Time','Always, never','Listen','Because','Mingle','Tell','Check'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5:5, s5b:6, s6:7, s7:8};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const clockImg = (file, alt) => img(ART + file, alt || 'A clock');
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const noted = items => `<div class="pr-noted">${items.map(l=>`<button type="button" data-say="${h(l.say)}"><span>${h(l.say)}</span><small>${h(l.note)}</small></button>`).join('')}</div>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  /* A quiz where each question has a picture (a photo or a clock) above the choices. */
  const quizPics = (prefix, items, pictureOf, cls) => `<div class="pr-quiz u5-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u5-qpic">${pictureOf(q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const dots = n => `<span class="u5-dots" aria-label="${n} days out of 7">${Array.from({length:7}, (_, i)=>`<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const STEP_ICON = {
    write: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="30" height="42" rx="4" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M19 20h16M19 29h16M19 38h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M46 54l-3-9 14-16 6 5-14 16z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="currentColor"/><path d="M8 50c0-11 6-18 14-18s14 7 14 18z" fill="currentColor"/><circle cx="46" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M36 50c1-9 5-15 10-15s9 6 10 15z" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    move: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const MINGLE_FLOW = [
    {ic:'write', head:'Write', text:'My times on my sheet'},
    {ic:'find', head:'Find', text:'A classmate. Stand up.'},
    {ic:'ask', head:'Ask', text:'One question. Listen.'},
    {ic:'write', head:'Write', text:'The name (and time)'},
    {ic:'thanks', head:'Thank', text:'"Thank you!" Then move.'}
  ];

  function build(add, W){
    /* ===== Start ===== */
    add(0, 'A day in my life', `<div class="pr-hero">${img('dr-wake.jpg','A young man waking up')}<p class="pr-big">Unit 5: My Daily Routine</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`);
    add(0, 'Today’s speaking task', `${W.list(TELL_DAY.steps.slice(0, 5))}`, {tight:true});

    /* ===== Warm-up: Stand Up, Sit Down ===== */
    add(1, 'Stand Up, Sit Down', W.list(STAND_UP.steps), {tight:true});
    add(1, 'Five sentences', `${frames(STAND_UP.sentences)}${chips(STAND_UP.helpers)}<div class="pr-row">${W.done('s1','We played the game')}</div>`, {tight:true, cls:'five'});

    /* ===== Words: Point & Say ===== */
    add(2, 'Point & Say: my day', `<div class="u5-pics n8">${WORDS.map(w=>`<button type="button" class="pr-pic" data-say="${h(w.word)}">${photo(w.pic)}<span>${h(w.word)}</span></button>`).join('')}</div>`, {tight:true, cls:'pics'});
    add(2, 'Point & Say: with a partner', `${W.list(POINT_SAY.steps)}<div class="u5-pics n4 small">${WORDS.slice(0,4).map(w=>`<button type="button" class="pr-pic" data-say="${h(w.word)}">${photo(w.pic)}<span>${h(w.word)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s2','We did Point & Say')}</div>`, {tight:true, cls:'pics'});
    add(2, 'What is it?', quizPics('pq', PIC_QUIZ, q=>photo(q.pic), 'four') + W.reveal(), {tight:true});

    /* ===== Time ===== */
    add(3, 'Two ways to say the time', `<div class="u5-times two">${CORE_TIMES.map(t=>`<button type="button" class="u5-time" data-say="${h(t.num + '. ' + t.say + '.')}">${clockImg(t.clock, 'A clock showing ' + t.digital)}<b>${t.digital} <small>${t.ap}</small></b><em>${h(t.num)}</em><span>${h(t.say)}</span></button>`).join('')}</div><p class="pr-note">You know the first way. The second way is new. Tap a clock to hear both.</p>`, {tight:true, cls:'times'});
    add(3, 'Past and to', `<div class="u5-rules">${TIME_RULES.map(r=>`<button type="button" class="u5-rule" data-say="${h(r.ex.replace(/^\S+\s/, ''))}"><b>${h(r.digits)}</b><span>${h(r.say)}</span><small>${h(r.ex)}</small></button>`).join('')}</div><div class="u5-ampm"><p><b>AM</b> ${h(AMPM_RULE[0].replace(/^AM is /, ''))}</p><p><b>PM</b> ${h(AMPM_RULE[1].replace(/^PM is /, ''))}</p><p class="u5-at">${h(AT_RULE)}</p></div>`, {tight:true, cls:'rules'});
    add(3, 'Minutes past', `<div class="u5-mp"><div class="u5-mp-pic">${clockImg('clock-pastto.svg', 'A clock. The right half is past. The left half is to.')}${PAST_TO.map(x=>`<p>${h(x)}</p>`).join('')}</div><div class="u5-mp-clocks">${MINUTES_PAST.map(c=>`<button type="button" class="pr-pic" data-say="${h(c.say)}">${clockImg(c.clock, 'A clock showing ' + c.digital)}<span>${h(c.say)}</span><small>${c.digital}</small></button>`).join('')}</div></div><p class="pr-note">${h(MINUTES_NOTE)}</p>`, {tight:true, cls:'mp'});
    [[CLOCK_SET_A, 'Point & Say: the time (A)'], [CLOCK_SET_B, 'Point & Say: the time (B)']].forEach(([set, title], n)=>
      add(3, title, `<div class="u5-pics n6 clocks">${set.map(c=>`<button type="button" class="pr-pic" data-say="${h(c.say)}">${clockImg(c.clock)}<span>${h(c.say)}</span><small>${c.digital}</small></button>`).join('')}</div>${n ? `<div class="pr-row">${W.done('s3','We said the times')}</div>` : `<p class="pr-note">${h(TIME_PAIR.join(' '))}</p>`}`, {tight:true, cls:'pics hide'}));
    add(3, 'Which time?', quizPics('tq', TIME_QUIZ, q=>clockImg(q.clock), 'four') + W.reveal(), {tight:true});

    /* ===== Always, usually, sometimes, never ===== */
    add(4, 'How often?', `<div class="u5-freq">${FREQ.map(f=>`<button type="button" class="u5-fq" data-say="${h(f.ex)}"><b>${h(f.word)}</b>${dots(f.days)}<small>${h(f.note)}</small><span>${h(f.ex)}</span></button>`).join('')}</div><p class="pr-note">Each dot is one day of the week. Tap a card to hear the sentence.</p>`, {tight:true, cls:'freq'});
    add(4, 'Where does it go?', `<div class="u5-order">${FREQ_RULE.parts.map((p,i)=>`<span class="u5-part p${i}">${h(p)}</span>`).join('<i>+</i>')}</div><div class="u5-ex">${FREQ_RULE.examples.map(e=>`<button type="button" data-say="${h(e.join(' '))}"><span class="p0">${h(e[0])}</span><span class="p1">${h(e[1])}</span><span class="p2">${h(e[2])}</span></button>`).join('')}</div>`, {tight:true, cls:'order'});
    add(4, 'Build a sentence', `<div class="u5-buildbox"><p class="u5-sentence" data-sentence aria-live="polite"><span>I</span> <em>___</em> <em>___</em></p>
        <div class="u5-choose"><b>1. Choose a word</b>${BUILD_ADV.map(a=>`<button type="button" class="pr-chip" data-adv="${a}">${a}</button>`).join('')}</div>
        <div class="u5-choose"><b>2. Choose what you do</b>${BUILD_VERB.map(v=>`<button type="button" class="pr-chip" data-verb="${h(v)}">${h(v)}</button>`).join('')}</div>
        <div class="pr-row"><button type="button" class="pr-btn" data-buildsay>${icon('play',{size:22})} Hear it</button></div></div>`, {tight:true, cls:'build'});
    add(4, 'Fix the Frame', `<div class="u5-order small">${FREQ_RULE.parts.map((p,i)=>`<span class="u5-part p${i}">${h(p)}</span>`).join('<i>+</i>')}</div>${quizGrid('fx', FIX_FRAME, q=>q.wrong, 'u5-fix')}${W.reveal()}`, {tight:true, cls:'fix'});
    add(4, 'Say it about you', `<div class="u5-pics n4 small">${FREQ_SAY.pics.map(k=>`<div class="pr-pic static">${photo(k)}<span>${k === 'wake' ? 'wake up' : k === 'lunch' ? 'have lunch' : k === 'breakfast' ? 'eat breakfast' : 'exercise'}</span></div>`).join('')}</div>${W.list(FREQ_SAY.steps)}<div class="pr-row">${W.done('s4','We said four sentences')}</div>`, {tight:true, cls:'pics'});

    /* ===== Listen ===== */
    LISTEN_TIMES.forEach((r,i)=> add(5, `Listen ${i+1}: which clock?`, `${play(`data-hear="${i}"`, 'Listen')}${W.choices(`lt${i}`, r.options.map(c=>clockImg(c)), r.correct, 'clocks', false)}${W.reveal()}<p class="pr-said pr-after">${h(r.say)}</p>`, {tight:true}));
    add(5, 'Listen: Mina’s day', `<div class="pr-hero small">${photo('class')}</div>${play('data-mina="all"', 'Hear Mina')}<p class="pr-big">Tap a number to hear one line.</p><div class="pr-row">${MINA.lines.map((l,i)=>`<button type="button" class="pr-num" data-mline="${i}">${i+1}</button>`).join('')}</div>`, {tight:true});
    add(5, 'Mina: questions', quizGrid('mt', MINA.tasks, q=>q.q, 'four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-mina="all">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});

    /* ===== Because Bridge and Safety Net ===== */
    add(6, 'Because Bridge', `${frames(BECAUSE)}<p class="pr-note">"Because" gives a reason.</p>`, {tight:true});
    add(6, 'Complete the bridge', `<div class="pr-bridge">${BRIDGE.map((b,i)=>W.field(`bridge.${i}`, b.replace(' ___.',''), 'your reason', 40)).join('')}</div>${chips(BRIDGE_WORDS)}<p class="pr-note">Share one sentence with a partner.</p>`, {tight:true});
    add(6, 'Safety Net', `${noted(SAFETY_NET)}<p class="pr-note">Use these when you need help. It is OK to ask.</p>`, {tight:true});

    /* ===== Mingle ===== */
    add(7, 'Earlier or later?', `<div class="u5-el"><div class="e">${clockImg(EARLIER_LATER.earlier.clock)}<b>earlier</b><span>Mai: 6:00</span></div><div class="m">${clockImg(EARLIER_LATER.me.clock)}<b>me</b><span>7:00</span></div><div class="l">${clockImg(EARLIER_LATER.later.clock)}<b>later</b><span>Ben: 8:00</span></div></div>
      <div class="pr-row"><button type="button" class="pr-btn" data-say="${h(EARLIER_LATER.earlier.say)}">${icon('play',{size:22})} Mai</button><button type="button" class="pr-btn" data-say="${h(EARLIER_LATER.later.say)}">${icon('play',{size:22})} Ben</button></div>`, {tight:true, cls:'el'});
    add(7, 'Find someone who...', `<div class="u5-goals">${MINGLE_GOALS.map((g,i)=>`<button type="button" class="u5-goal" data-say="${h(g.q)}">${photo(g.pic)}<i>${i+1}</i><b>${h(g.goal)}</b><span>${h(g.q)}</span></button>`).join('')}</div>`, {tight:true, cls:'goals'});
    add(7, 'How to mingle', `<div class="u5-flow">${MINGLE_FLOW.map((s,i)=>`<div class="u5-flowstep"><i>${i+1}</i>${STEP_ICON[s.ic]}<b>${h(s.head)}</b><span>${h(s.text)}</span></div>`).join('')}</div>${chips(MINGLE_HELP)}`, {tight:true, cls:'flow'});
    add(7, 'Your mingle sheet', `<div class="u5-sheet"><p class="u5-my"><b>My wake-up time:</b> ____ &nbsp;&nbsp; <b>My bed time:</b> ____</p>${MINGLE_GOALS.map((g,i)=>`<div class="r"><i>${i+1}</i><span>${h(g.goal)}</span><em>Name ________ ${g.writes === 'name and time' ? 'Time ______' : ''}</em></div>`).join('')}</div><p class="pr-note">Use the paper sheet. Write the name${' '}and the time.</p>`, {tight:true, cls:'sheet'});
    add(7, 'Daily Routine Mingle', `<p class="pr-big">Stand up. Ask. Write. Move.</p>${W.clock(720)}<div class="pr-row">${W.done('s6','I finished the mingle')}</div>`, {tight:true});
    add(7, 'Tell a partner', `${frames(MINGLE_REPORT)}<p class="pr-note">Tell your partner who you found. Use the names from your sheet.</p>`, {tight:true});

    /* ===== Tell Your Day ===== */
    add(8, 'Tell Your Day: listen', `${frames(TELL_DAY.model)}<div class="pr-row"><button type="button" class="pr-btn" data-model>${icon('play',{size:22})} Hear the model</button></div>`, {tight:true});
    add(8, 'Your picture cards', `<div class="u5-pics n5">${TELL_DAY.cards.map((k,i)=>`<div class="pr-pic static">${photo(k)}<span>${i+1}</span></div>`).join('')}</div><p class="pr-note">Choose 4 or 5 of your own pictures. Start with ${TELL_DAY.order.map(x=>`<b>${h(x)}</b>`).join(' ')}</p>`, {tight:true, cls:'pics cards'});
    add(8, TELL_DAY.title, `${W.tabs([['time','Timer'], ['check','Partner checklist'], ['ask','Questions']])}
      <div data-view="time"><p class="pr-big">Tell your day. Then change roles.</p><div class="pr-bigclock">${W.clock(60)}</div><div class="pr-row"><button type="button" class="pr-btn ghost on" data-secs="60">1 minute</button><button type="button" class="pr-btn ghost" data-secs="120">2 minutes</button></div></div>
      <div data-view="check" hidden><p class="pr-big">Your partner listens and checks.</p>${W.checks('peer', PEER_CHECKLIST)}</div>
      <div data-view="ask" hidden><p class="pr-big">Your partner asks one question.</p>${noted(TELL_DAY.questions.map(q=>({say:q, note:''})))}</div>
      <div class="pr-row">${W.done('s7','We finished the task')}</div>`, {tight:true, cls:'speak'});
    add(8, 'Your video at home', `${W.list(VLOG_HOME.steps)}<div class="pr-row"><a class="pr-btn" href="${VLOG_HOME.href}" target="_blank" rel="noopener">${h(VLOG_HOME.title)} →</a></div>`, {tight:true});

    /* ===== Check ===== */
    add(9, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(9, 'Exit ticket', `<div class="pr-exit">
        <div>${EXIT_CFG.questions.map((q,i)=>`<p class="pr-label">${i+1}. ${h(q.q)}</p>${W.choices(`ex${i}`, q.options.map(h), q.correct, 'stack')}`).join('')}</div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(9, 'Goodbye', `<p class="pr-huge">See you next class!</p><p class="pr-big">Your video: tell your teacher where to send it.</p><p class="pr-note" data-endnote></p>`);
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
    if(done.includes('s2') && allDone('pq', PIC_QUIZ)) markActivityComplete('s2', {score:`${rightCount('pq', PIC_QUIZ)}/${PIC_QUIZ.length}`});
    if(done.includes('s3') && allDone('tq', TIME_QUIZ)) markActivityComplete('s3', {score:`${rightCount('tq', TIME_QUIZ)}/${TIME_QUIZ.length}`});
    if(done.includes('s4') && allDone('fx', FIX_FRAME)) markActivityComplete('s4', {score:`Fix the Frame ${rightCount('fx', FIX_FRAME)}/${FIX_FRAME.length}`});
    if(allDone('lt', LISTEN_TIMES) && allDone('mt', MINA.tasks)) markActivityComplete('s5', {score:`${rightCount('lt', LISTEN_TIMES) + rightCount('mt', MINA.tasks)}/${LISTEN_TIMES.length + MINA.tasks.length}`});
    const f = getS('fields', {});
    if(BRIDGE.filter((b,i)=> (f['bridge.'+i] || '').trim()).length >= 3) markActivityComplete('s5b', {completionStatus:'completed'});
    if(done.includes('s6')) markActivityComplete('s6', {completionStatus:'completed'});
    if(done.includes('s7')) markActivityComplete('s7', {score:`${getS('peer', []).length}/${PEER_CHECKLIST.length}`});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s8', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  const built = {adv:'', verb:''};
  const sentenceOf = () => `I ${built.adv} ${built.verb}.`;
  function paintBuild(slide){
    const box = slide.querySelector('[data-sentence]'); if(!box) return;
    box.innerHTML = `<span>I</span> ${built.adv ? `<strong>${h(built.adv)}</strong>` : '<em>___</em>'} ${built.verb ? `<span>${h(built.verb)}.</span>` : '<em>___</em>'}`;
    slide.querySelectorAll('[data-adv]').forEach(b=> b.classList.toggle('sel', b.dataset.adv === built.adv));
    slide.querySelectorAll('[data-verb]').forEach(b=> b.classList.toggle('sel', b.dataset.verb === built.verb));
  }
  function click(t, slide, deck){
    const d = t.dataset;
    if(d.hear !== undefined){ const r = LISTEN_TIMES[+d.hear]; speak(r.say, {pitch:r.pitch}); return true; }
    if(d.mina !== undefined){ speakItems(MINA.lines.map(text=>({text, opts:VOICE.A}))); return true; }
    if(d.mline !== undefined){ speak(MINA.lines[+d.mline], VOICE.A); return true; }
    if(d.model !== undefined){ speakItems(TELL_DAY.model.map(text=>({text}))); return true; }
    if(d.adv !== undefined){ built.adv = d.adv; paintBuild(slide); if(built.verb) speak(sentenceOf()); return true; }
    if(d.verb !== undefined){ built.verb = d.verb; paintBuild(slide); if(built.adv) speak(sentenceOf()); return true; }
    if(d.buildsay !== undefined){ if(built.adv && built.verb) speak(sentenceOf()); return true; }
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
    paintBuild(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u5', label:'Unit 5 slides', parts:PARTS, refreshPart:5, build, check, click, input, draw,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's8' ? s.title === 'Check yourself' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
