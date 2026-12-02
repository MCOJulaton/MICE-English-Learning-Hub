/* ===================== UNIT 8 SLIDES =====================
   Free Time Activities: Travel and Vacations. The lesson itself. The projector, phones and iPads show
   these same slides (engine: js/lesson-slides.js). Content comes from data.js. check() below turns
   what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Words','Grammar','Plan','Listen','Mingle','Reflect'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5:5, s5b:5, s6:6, s7:7};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const quizPics = (prefix, items, pictureOf, cls) => `<div class="pr-quiz u8-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u8-qpic">${pictureOf(q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  /* A line of a talk. data-vsay = "A|text": tap to hear it in that person's voice. */
  const bubble = l => `<button type="button" class="u8-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${l.who === 'A' ? 'Agent' : 'Customer'}</i><span>${h(l.text)}</span></button>`;
  const bubbles = (lines, labels) => `<div class="u8-chat">${lines.map(l=>`<button type="button" class="u8-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels ? labels[l.who] : (l.who === 'A' ? 'Agent' : 'Customer'))}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const ICON = {
    write: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="30" height="42" rx="4" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M19 20h16M19 29h16M19 38h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M46 54l-3-9 14-16 6 5-14 16z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="currentColor"/><path d="M8 50c0-11 6-18 14-18s14 7 14 18z" fill="currentColor"/><circle cx="46" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M36 50c1-9 5-15 10-15s9 6 10 15z" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    move: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plane: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M58 8 6 28l16 7 6 17 8-11 12 9z" fill="currentColor"/><path d="M22 35 58 8 28 40z" fill="#fff" opacity=".45"/></svg>',
    bus: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="10" width="48" height="38" rx="8" fill="currentColor"/><rect x="13" y="16" width="38" height="14" rx="3" fill="#fff"/><circle cx="20" cy="42" r="3" fill="#fff"/><circle cx="44" cy="42" r="3" fill="#fff"/><rect x="14" y="50" width="8" height="6" fill="currentColor"/><rect x="42" y="50" width="8" height="6" fill="currentColor"/></svg>',
    bridge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 40Q32 4 60 40" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 44h56M16 44V30M32 44V20M48 44V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M52 32H14M28 16 12 32l16 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8.5 17.5 19 2.7-13.8 13.4 3.3 19L32 48.7 15 57.6l3.3-19L4.5 25.2l19-2.7z" fill="currentColor"/></svg>',
    wish: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" fill="currentColor"/><path d="M50 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="currentColor"/></svg>'
  };
  const bridgeArc = '<svg class="u8-arc" viewBox="0 0 220 70" aria-hidden="true"><path d="M6 64Q110 -14 214 64" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M6 64h208M40 64V38M110 64V14M180 64V38" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';

  function build(add, W){
    /* ===== Start and Engage ===== */
    add(0, 'Free Time Activities', `<div class="pr-hero">${photo('beach')}<p class="pr-big">Unit 8: Travel and Vacations</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});
    add(1, 'Beach or Mountain?', `<div class="u8-two">${CHOICE.places.map(p=>`<button type="button" class="u8-place" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.label)}</b></button>`).join('')}</div>${W.list(CHOICE.steps.slice(1,2))}<p class="pr-note">Tap a photo to hear the sentence.</p>`, {tight:true, cls:'two'});
    add(1, 'Tell a partner', `<div class="u8-two small">${CHOICE.places.map(p=>`<div class="u8-place static">${photo(p.pic)}<b>${h(p.label)}</b></div>`).join('')}</div><div class="u8-talk"><div>${chips(CHOICE.prompts)}</div><div>${chips(CHOICE.answers)}</div></div><div class="pr-row">${W.done('s1','We talked about it')}</div>`, {tight:true, cls:'two'});

    /* ===== Words: Point & Say ===== */
    add(2, 'Point & Say: travel words', `<div class="u8-trip">${WORDS.map(w=>`<button type="button" class="pr-pic" data-say="${h(w.word)}">${photo(w.pic)}<span>${h(w.word)}</span></button>`).join('')}</div>`, {tight:true, cls:'pics'});
    add(2, 'Point & Say: with a partner', `${W.list(POINT_SAY.steps)}<div class="u8-trip small">${WORDS.slice(0,3).map(w=>`<button type="button" class="pr-pic" data-say="${h(w.word)}">${photo(w.pic)}<span>${h(w.word)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s2','We did Point & Say')}</div>`, {tight:true, cls:'pics'});
    add(2, 'What is it?', quizPics('pq', PIC_QUIZ, q=>photo(q.pic), 'four') + W.reveal(), {tight:true});

    /* ===== Grammar Support ===== */
    add(3, 'Pattern 1: where?', `<div class="u8-pat">${PATTERN1.map(p=>`<button type="button" class="u8-patcard" data-say="${h(p.say)}">${photo(p.pic)}<span>${h(p.say)}</span></button>`).join('')}</div><p class="pr-note">Tap a card to hear the sentence.</p>`, {tight:true, cls:'pat'});
    add(3, 'visit or travel to?', `<div class="u8-vs"><div class="ok"><i>✓</i>${VISIT_RULE.good.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}<small>visit + place &nbsp;|&nbsp; travel to + place</small></div><div class="no"><i>✗</i><p>${h(VISIT_RULE.bad)}</p><small>${h(VISIT_RULE.note)}</small></div></div>`, {tight:true, cls:'vs'});
    add(3, 'Pattern 2: how?', `<div class="u8-trans">${PATTERN2.map(p=>`<button type="button" class="u8-tcard" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.label)}</b><span>${h(p.say)}</span></button>`).join('')}</div><p class="pr-note">go by plane &nbsp; travel by bus &nbsp; (by + the way you travel)</p>`, {tight:true, cls:'trans'});
    add(3, 'Pattern 3: Because Bridge', `<div class="u8-brs">${PATTERN3.map(p=>`<button type="button" class="u8-br" data-say="${h(p.say)}"><span class="a">${h(p.main)}</span><span class="mid"><b>because</b>${bridgeArc}</span><span class="b">${h(p.because)}.</span></button>`).join('')}</div><p class="pr-note">"Because" is a bridge. It connects your choice to your reason.</p>`, {tight:true, cls:'brs'});
    add(3, 'Fix the Frame', `${quizGrid('fx', FIX_FRAME, q=>q.wrong, 'u8-fix')}${W.reveal()}<div class="pr-row">${W.done('s3','We checked the grammar')}</div>`, {tight:true, cls:'fix'});

    /* ===== Plan: Guided Speaking and Because Bridge ===== */
    add(4, 'Where to? Look and say', `<div class="u8-trip">${PLAN.dest.map(d=>`<button type="button" class="pr-pic" data-say="I want to visit ${h(d.word)}.">${photo(d.pic)}<span>${h(d.word)}</span></button>`).join('')}</div><p class="pr-note">Tap a place. Say: "I want to visit ___."</p>`, {tight:true, cls:'pics'});
    add(4, 'Build your travel plan', `<div class="u8-plan">${PLAN.frames.map(f=>`<div class="row" data-row="${f.key}"><p class="fr" data-frame="${f.key}">${h(f.frame)}</p><div class="opts">${(f.key === 'dest' ? PLAN.dest.map(d=>d.word) : PLAN[f.key]).map(o=>`<button type="button" class="pr-chip" data-plan="${f.key}" data-val="${h(o)}">${h(o)}</button>`).join('')}</div></div>`).join('')}</div><div class="pr-row"><button type="button" class="pr-btn" data-plansay>${icon('play',{size:22})} Hear my plan</button></div>`, {tight:true, cls:'plan'});
    add(4, 'Model plan: Japan', `<div class="u8-modelplan"><div class="pics">${photo('japan')}${photo('plane')}${photo('hotel')}</div>${frames(PLAN.model)}</div><div class="pr-row"><button type="button" class="pr-btn" data-planmodel>${icon('play',{size:22})} Hear the model</button></div><p class="pr-note">Now say your plan to a partner. Then switch.</p><div class="pr-row">${W.done('s4','We shared our plans')}</div>`, {tight:true, cls:'modelplan'});

    /* ===== Listen: Booking a Vacation, Model It ===== */
    add(5, BOOKING.title, `<div class="u8-agent"><span>${ICON.ask}</span><b>Customer and travel agent</b></div>${play('data-book="1"', 'Listen')}<p class="pr-big">Listen. Then answer three questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-book="2">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'book'});
    add(5, 'Booking a Vacation: questions', quizGrid('bk', BOOKING.tasks, q=>q.q, 'u8-two3') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-book="2">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(5, 'Read the talk', `${bubbles(BOOKING.lines)}<p class="pr-note">Tap a line to hear it. Read with a partner.</p>`, {tight:true, cls:'chat'});
    add(5, 'Model It: AVOID or DO THIS?', `<div class="u8-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, {A:'Agent', B:'Customer'})}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, {A:'Agent', B:'Customer'})}</div></div>`, {tight:true, cls:'mi'});
    add(5, 'Model It: which is clearer?', `<p class="pr-big">${h(MODEL_IT.pick.q)}</p>${W.choices('mi0', MODEL_IT.pick.options.map(h), MODEL_IT.pick.correct, 'two')}${W.reveal()}<div class="u8-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div>`, {tight:true, cls:'mi2'});

    /* ===== Mingle: Dream Vacation Agent Mingle ===== */
    add(6, 'Dream Vacation Agent Mingle', `<div class="pr-hero small">${photo('map')}</div><p class="pr-big">${h(MINGLE.mission)}</p><div class="u8-qs">${MINGLE.questions.map((q,i)=>`<button type="button" data-say="${h(q.q)}"><i>${i+1}</i><b>${h(q.q)}</b><span>${h(q.frame)}</span></button>`).join('')}</div>`, {tight:true, cls:'mission'});
    add(6, 'Watch one talk', `${bubbles(MINGLE.demo, {A:'Agent', B:'Classmate'})}<p class="pr-note">Your teacher shows one talk. Then you try.</p>`, {tight:true, cls:'chat'});
    add(6, 'How to mingle', `<div class="u8-flow">${MINGLE.steps.map((s,i)=>`<div class="u8-flowstep"><i>${i+1}</i>${ICON[s.ic]}<b>${h(s.head)}</b><span>${h(s.text)}</span></div>`).join('')}</div>${chips(MINGLE_HELP)}`, {tight:true, cls:'flow'});
    add(6, 'Your travel-planning sheet', `<table class="u8-ws"><thead><tr><th>#</th>${MINGLE.columns.map(c=>`<th>${h(c)}</th>`).join('')}</tr></thead><tbody>${[1,2,3,4].map(n=>`<tr><td>${n}</td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table><p class="pr-note">Use the paper sheet. Write four classmates.</p>`, {tight:true, cls:'sheet'});
    add(6, 'Safety Net', `<div class="u8-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><i>${ICON[s.ic]}</i><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(6, 'Mingle time', `<p class="pr-big">Stand up. Ask. Write. Move.</p>${W.clock(1800)}<div class="u8-sn mini">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s6','I finished the mingle')}</div>`, {tight:true, cls:'sn2'});

    /* ===== Reflect and Assess ===== */
    add(7, 'Peer Feedback: 1 Star and 1 Wish', `${W.list(FEEDBACK.steps)}<div class="u8-fb"><div class="star"><span>${ICON.star}</span><h3>1 Star</h3>${FEEDBACK.star.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="wish"><span>${ICON.wish}</span><h3>1 Wish</h3>${FEEDBACK.wish.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div><div class="pr-row">${W.done('s7','We gave feedback')}</div>`, {tight:true, cls:'fb'});
    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(7, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">1. Write two travel words.</p><div class="pr-fields">${EXIT_CFG.words.map((w,i)=>W.field(`exit.w${i}`, w, 'for example: ticket', 20)).join('')}</div>
        <p class="pr-label">2. Complete the sentence.</p><p class="u8-exs">${h(EXIT_CFG.sentence.a)} <span>${W.field('exit.dest', 'place', 'a place', 24)}</span> ${h(EXIT_CFG.sentence.b)} <span>${W.field('exit.why', 'reason', 'a reason', 40)}</span>.</p></div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Goodbye', `<p class="pr-huge">Have a great trip!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: two words, one sentence, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const fv = k => ((getS('fields', {}))[k] || '').trim();
  const exitWords = () => [fv('exit.w0'), fv('exit.w1')].filter(Boolean).length;
  const exitSentence = () => !!(fv('exit.dest') && fv('exit.why'));
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-bind^="exit."]').forEach(i=>{ i.readOnly = !!x.sent; });
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = exitWords() < 2 ? 'Write two travel words.' : !exitSentence() ? 'Finish the sentence.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. Have a great trip!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const score = `words ${exitWords()}/2 | sentence ${exitSentence() ? 'done' : 'not done'} | confidence ${x.conf}/5`;
    const sentence = `I want to travel to ${fv('exit.dest')} because ${fv('exit.why')}.`;
    const note = x.note.trim() ? `Still hard: ${x.note.trim()}` : '';
    if(note) sendGranularRecord('Exit note', {score: note});
    markActivityComplete('exit', {score, answers: `${fv('exit.w0')}, ${fv('exit.w1')} | ${sentence}`});
    deck.paint();
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  function check(){
    const done = getS('done', []);
    if(done.includes('s1')) markActivityComplete('s1', {completionStatus:'reached'});
    if(done.includes('s2') && allDone('pq', PIC_QUIZ)) markActivityComplete('s2', {score:`${rightCount('pq', PIC_QUIZ)}/${PIC_QUIZ.length}`});
    if(done.includes('s3') && allDone('fx', FIX_FRAME)) markActivityComplete('s3', {score:`Fix the Frame ${rightCount('fx', FIX_FRAME)}/${FIX_FRAME.length}`});
    if(done.includes('s4')) markActivityComplete('s4', {completionStatus:'completed'});
    if(allDone('bk', BOOKING.tasks)) markActivityComplete('s5', {score:`${rightCount('bk', BOOKING.tasks)}/${BOOKING.tasks.length}`});
    if(LessonSlides.answer('mi0').done) markActivityComplete('s5b', {score:`${rightCount('mi', [MODEL_IT.pick])}/1`});
    if(done.includes('s6')) markActivityComplete('s6', {completionStatus:'completed'});
    if(done.includes('s7')) markActivityComplete('s7', {completionStatus:'completed'});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s8', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  const planSentences = () => {
    const p = getS('plan', {});
    return [
      p.dest ? `I want to visit ${p.dest}.` : '',
      p.trans ? `I want to go by ${p.trans}.` : '',
      p.stay ? `I want to stay at a ${p.stay}.` : '',
      p.why ? `I want to go there because ${becauseText(p.why)}.` : ''
    ].filter(Boolean);
  };
  function paintPlan(slide){
    const box = slide.querySelector('.u8-plan'); if(!box) return;
    const p = getS('plan', {});
    PLAN.frames.forEach(f=>{
      const el = box.querySelector(`[data-frame="${f.key}"]`);
      const val = f.key === 'why' && p.why ? becauseText(p.why) : p[f.key];
      el.innerHTML = h(f.frame).replace('___', val ? `<strong>${h(val)}</strong>` : '<em>___</em>');
    });
    box.querySelectorAll('[data-plan]').forEach(b=> b.classList.toggle('sel', p[b.dataset.plan] === b.dataset.val));
  }
  function click(t, slide, deck){
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.book !== undefined){ speakItems(BOOKING.lines.map(l=>({text:l.text, opts:VOICE[l.who]}))); return true; }
    if(d.plan !== undefined){
      const p = getS('plan', {}); p[d.plan] = d.val; setS('plan', p); paintPlan(slide);
      const text = d.plan === 'dest' ? `I want to visit ${d.val}.` : d.plan === 'trans' ? `I want to go by ${d.val}.` : d.plan === 'stay' ? `I want to stay at a ${d.val}.` : `I want to go there because ${becauseText(d.val)}.`;
      speak(text); return true;
    }
    if(d.plansay !== undefined){ const l = planSentences(); if(l.length) speakItems(l.map(text=>({text}))); return true; }
    if(d.planmodel !== undefined){ speakItems(PLAN.model.map(text=>({text}))); return true; }
    if(d.conf){ const x = exitData(); if(!x.sent){ x.conf = +d.conf; setS('exitData', x); exitPaint(slide); } return true; }
    if(d.send !== undefined){ exitSend(slide, deck); return true; }
    return false;
  }
  function input(el, slide){
    if(el.id === 'exitNote'){ const x = exitData(); if(x.sent) return; x.note = el.value; setS('exitData', x); }
    exitPaint(slide);
  }

  /* Called every time a slide is shown or something on it changes. */
  function draw(sl){
    const total = sl.querySelector('[data-total]');
    if(total){ const v = Object.values(getS('can', {})); total.textContent = v.length ? `Your score: ${v.reduce((a,b)=>a+b,0)} / ${CAN_DO.length*3}` : ''; }
    paintPlan(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u8', label:'Unit 8 slides', parts:PARTS, refreshPart:5, build, check, click, input, draw,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's8' ? s.title === 'Check yourself' : key === 's5b' ? s.title === 'Model It: AVOID or DO THIS?' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
