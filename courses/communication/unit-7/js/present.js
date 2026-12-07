/* ===================== UNIT 7 SLIDES =====================
   Food Culture: Markets, Meals and Eating Habits. The lesson itself. The projector, phones and
   iPads show these same slides (engine: js/lesson-slides.js). Content comes from data.js.
   check() below turns what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Words','Grammar','Speak','Listen','Mingle','Market','Reflect'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5:5, s5b:5, s6:6, s6b:7, s7:8};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}${q.why ? `<small class="u7-why pr-after">${h(q.why)}</small>` : ''}</div>`).join('')}</div>`;
  const quizPics = (prefix, items, pictureOf, cls) => `<div class="pr-quiz u7-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u7-qpic">${pictureOf(q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  /* A line of a talk. data-vsay = "A|text": tap to hear it in that person's voice. */
  const bubbles = (lines, labels) => `<div class="u7-chat">${lines.map(l=>`<button type="button" class="u7-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels[l.who])}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;
  const FAIR = {A:'Classmate 1', B:'Classmate 2'};

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const ICON = {
    write: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="30" height="42" rx="4" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M19 20h16M19 29h16M19 38h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M46 54l-3-9 14-16 6 5-14 16z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="currentColor"/><path d="M8 50c0-11 6-18 14-18s14 7 14 18z" fill="currentColor"/><circle cx="46" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M36 50c1-9 5-15 10-15s9 6 10 15z" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    move: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bowl: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 30h52c0 14-11 24-26 24S6 44 6 30z" fill="currentColor"/><path d="M22 24c0-5 4-5 4-10M32 24c0-5 4-5 4-10M42 24c0-5 4-5 4-10" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4C20 4 12 13 12 24c0 15 20 36 20 36s20-21 20-36C52 13 44 4 32 4z" fill="currentColor"/><circle cx="32" cy="24" r="8" fill="#fff"/></svg>',
    people: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="8" fill="currentColor"/><circle cx="44" cy="18" r="8" fill="currentColor"/><path d="M4 52c0-12 7-20 16-20s16 8 16 20zM28 52c0-12 7-20 16-20s16 8 16 20z" fill="currentColor"/></svg>',
    bridge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 40Q32 4 60 40" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 44h56M16 44V30M32 44V20M48 44V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8.5 17.5 19 2.7-13.8 13.4 3.3 19L32 48.7 15 57.6l3.3-19L4.5 25.2l19-2.7z" fill="currentColor"/></svg>',
    wish: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" fill="currentColor"/><path d="M50 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="currentColor"/></svg>'
  };
  const bridgeArc = '<svg class="u7-arc" viewBox="0 0 220 70" aria-hidden="true"><path d="M6 64Q110 -14 214 64" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M6 64h208M40 64V38M110 64V14M180 64V38" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';
  const board = small => `<div class="u7-board${small ? ' small' : ''}">${PRICE_BOARD.map(p=>`<button type="button" class="u7-price" data-say="${h(p.food)}. ${p.price} baht.">${photo(p.pic)}<b>${h(p.food)}</b><span>${p.price} baht</span></button>`).join('')}</div>`;

  function build(add, W){
    /* ===== Start and Engage ===== */
    add(0, 'Food Culture', `<div class="pr-hero">${photo('market')}<p class="pr-big">Unit 7: Markets, Meals and Eating Habits</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});
    add(1, 'Night Market or Mall Restaurant?', `<div class="u7-two">${CHOICE.places.map(p=>`<button type="button" class="u7-place" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.label)}</b></button>`).join('')}</div>${W.list(CHOICE.steps.slice(1,2))}<p class="pr-note">Tap a photo to hear the sentence.</p>`, {tight:true, cls:'two'});
    add(1, 'Tell a partner', `<div class="u7-two small">${CHOICE.places.map(p=>`<div class="u7-place static">${photo(p.pic)}<b>${h(p.label)}</b></div>`).join('')}</div><div class="u7-talk"><div>${chips(CHOICE.prompts)}</div><div>${chips(CHOICE.answers)}</div></div><div class="pr-row">${W.done('s1','We talked about it')}</div>`, {tight:true, cls:'two'});

    /* ===== Words: Point & Say ===== */
    add(2, 'Point & Say: food culture words', `<div class="u7-words">${WORDS.map(w=>`<button type="button" class="pr-pic" data-say="${h(w.word)}">${photo(w.pic)}<span>${h(w.word)}</span></button>`).join('')}</div>`, {tight:true, cls:'pics'});
    add(2, 'Point & Say: with a partner', `${W.list(POINT_SAY.steps)}<div class="u7-more"><b>More words (you do not need to remember them):</b>${chips(MORE_WORDS)}</div><div class="pr-row">${W.done('s2','We did Point & Say')}</div>`, {tight:true});
    add(2, 'What is it?', quizPics('pq', PIC_QUIZ, q=>photo(q.pic), 'four') + W.reveal(), {tight:true});

    /* ===== Grammar and Sentence Review ===== */
    add(3, 'How we eat', `<div class="u7-gram">${GRAMMAR.map(g=>`<button type="button" class="u7-gcard" data-say="${h(g.say)}">${photo(g.pic)}<b>${h(g.head)}</b><span>${h(g.say)}</span></button>`).join('')}</div><p class="pr-note">Tap a card to hear the sentence.</p>`, {tight:true, cls:'gram'});
    add(3, 'Where does usually go?', `<div class="u7-order">${USUALLY_RULE.parts.map((p,i)=>`<div class="u7-part p${i}"><b>${h(p)}</b><small>${h(USUALLY_RULE.labels[i])}</small></div>`).join('<i>+</i>')}</div><p class="pr-big">${h(USUALLY_RULE.note)}</p>${chips(USUALLY_RULE.more)}<p class="pr-note">eat <b>with</b> a spoon and fork &nbsp;|&nbsp; eat <b>with</b> chopsticks</p>`, {tight:true, cls:'order'});
    add(3, 'Fix the Frame', `${quizGrid('fx', FIX_FRAME, q=>q.wrong, 'u7-fix')}${W.reveal()}<div class="pr-row">${W.done('s3','We checked the grammar')}</div>`, {tight:true, cls:'fix'});

    /* ===== Speak: Guided Speaking and Because Bridge ===== */
    add(4, 'My hometown food', `<div class="u7-plan">${HOMETOWN.frames.map(f=>`<div class="row"><p class="fr" data-frame="${f.key}">${h(f.frame)}</p><div class="opts">${HOMETOWN[f.key].map(o=>`<button type="button" class="pr-chip" data-home="${f.key}" data-val="${h(o)}">${h(o)}</button>`).join('')}</div></div>`).join('')}</div><div class="pr-row"><button type="button" class="pr-btn" data-homesay>${icon('play',{size:22})} Hear my sentences</button></div>`, {tight:true, cls:'plan'});
    add(4, 'Model: Hokkien noodles', `<div class="u7-model"><div class="pics">${photo('chop')}${photo('stall')}${photo('share')}</div>${frames(HOMETOWN.model)}</div><div class="pr-row"><button type="button" class="pr-btn" data-homemodel>${icon('play',{size:22})} Hear the model</button></div><p class="pr-note">Now tell a partner about your hometown food. Then switch.</p><div class="pr-row">${W.done('s4','We talked about our food')}</div>`, {tight:true, cls:'model'});

    /* ===== Listen: At the Night Market, Model It ===== */
    add(5, MARKET_TALK.title, `<div class="pr-hero small">${photo('seller')}</div>${play('data-talk="1"', 'Listen')}<p class="pr-big">Listen. Then answer four questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'talk'});
    add(5, 'At the Night Market: questions', quizGrid('mk', MARKET_TALK.tasks, q=>q.q, 'four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(5, 'Read the talk', `${bubbles(MARKET_TALK.lines, MARKET_TALK.who)}<p class="pr-note">Tap a line to hear it. Read with a partner.</p>`, {tight:true, cls:'chat long'});
    add(5, 'Model It: AVOID or DO THIS?', `<div class="u7-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, FAIR)}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, FAIR)}</div></div>`, {tight:true, cls:'mi'});
    add(5, 'Model It: which is better?', `<p class="pr-big">${h(MODEL_IT.pick.q)}</p>${W.choices('mi0', MODEL_IT.pick.options.map(h), MODEL_IT.pick.correct, 'two')}${W.reveal()}<div class="u7-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div>`, {tight:true, cls:'mi2'});

    /* ===== Mingle: International Food Fair Mingle ===== */
    add(6, 'International Food Fair Mingle', `<p class="pr-big">${h(MINGLE.mission)}</p><div class="u7-qs">${MINGLE.questions.map((q,i)=>`<button type="button" data-say="${h(q.q)}"><i>${i+1}</i><b>${h(q.q)}</b><span>${h(q.frame)}</span></button>`).join('')}</div>`, {tight:true, cls:'mission'});
    add(6, 'Watch one talk', `${bubbles(MINGLE.demo, FAIR)}<p class="pr-note">Your teacher shows one talk. Then you try.</p>`, {tight:true, cls:'chat long'});
    add(6, 'How to mingle', `<div class="u7-flow">${MINGLE.steps.map((s,i)=>`<div class="u7-flowstep"><i>${i+1}</i>${ICON[s.ic]}<b>${h(s.head)}</b><span>${h(s.text)}</span></div>`).join('')}</div>${chips(MINGLE_HELP)}`, {tight:true, cls:'flow'});
    add(6, 'Your Food Fair sheet', `<table class="u7-ws"><thead><tr><th>#</th>${MINGLE.columns.map(c=>`<th>${h(c)}</th>`).join('')}</tr></thead><tbody>${[1,2,3,4].map(n=>`<tr><td>${n}</td>${MINGLE.columns.map(()=>'<td></td>').join('')}</tr>`).join('')}</tbody></table><p class="pr-note">Use the paper sheet. Write four classmates.</p>`, {tight:true, cls:'sheet'});
    add(6, 'Safety Net', `<div class="u7-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><i>${ICON[s.ic]}</i><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(6, 'Mingle time', `<p class="pr-big">Stand up. Ask. Write. Move.</p>${W.clock(1200)}<div class="u7-sn mini">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s6','I finished the mingle')}</div>`, {tight:true, cls:'sn2'});

    /* ===== Market: Thai Market Role-Play ===== */
    add(7, 'Thai Market Role-Play', `${board()}<p class="pr-note">${h(PRICE_RULE)} Tap a food to hear it.</p><div class="u7-roles"><div class="cust"><h3>Customer</h3>${ROLES.customer.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="sell"><h3>Food seller</h3>${ROLES.seller.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div>`, {tight:true, cls:'market'});
    add(7, 'Watch the model', `${bubbles(ROLEPLAY_MODEL, {A:'Food seller', B:'Customer'})}<div class="pr-row"><button type="button" class="pr-btn" data-rpmodel>${icon('play',{size:22})} Hear the talk</button></div>`, {tight:true, cls:'chat long'});
    add(7, 'Role-play time', `${board(true)}${W.list(ROLEPLAY_STEPS)}${W.clock(480)}<div class="pr-row">${W.done('s6b','We played both roles')}</div>`, {tight:true, cls:'market2'});
    add(7, 'Round 2: your video', `${W.list(ROUND2.steps)}<p class="pr-note">${h(PRICE_RULE)} Any 3 foods on the board cost less than 200 baht.</p><div class="pr-row"><a class="pr-btn" href="${ROUND2.link}" target="_blank" rel="noopener">Open the video assignment →</a></div>`, {tight:true, cls:'round2'});

    /* ===== Reflect and Assess ===== */
    add(8, 'Peer Feedback: 1 Star and 1 Wish', `${W.list(FEEDBACK.steps)}<div class="u7-fb"><div class="star"><span>${ICON.star}</span><h3>1 Star</h3>${FEEDBACK.star.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="wish"><span>${ICON.wish}</span><h3>1 Wish</h3>${FEEDBACK.wish.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div><div class="pr-row">${W.done('s7','We gave feedback')}</div>`, {tight:true, cls:'fb'});
    add(8, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(8, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">1. Write two food culture words.</p><div class="pr-fields">${EXIT_CFG.words.map((w,i)=>W.field(`exit.w${i}`, w, 'for example: chopsticks', 24)).join('')}</div>
        <p class="pr-label">2. Complete the sentence.</p><p class="u7-exs">${h(EXIT_CFG.sentence.a)} <span>${W.field('exit.place', 'place', 'a place', 24)}</span> ${h(EXIT_CFG.sentence.b)} <span>${W.field('exit.why', 'reason', 'a reason', 40)}</span>.</p></div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(8, 'Goodbye', `<p class="pr-huge">Enjoy your meal!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: two words, one sentence, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const fv = k => ((getS('fields', {}))[k] || '').trim();
  const exitWords = () => [fv('exit.w0'), fv('exit.w1')].filter(Boolean).length;
  const exitSentence = () => !!(fv('exit.place') && fv('exit.why'));
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-bind^="exit."]').forEach(i=>{ i.readOnly = !!x.sent; });
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = exitWords() < 2 ? 'Write two food culture words.' : !exitSentence() ? 'Finish the sentence.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. Enjoy your meal!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const score = `words ${exitWords()}/2 | sentence ${exitSentence() ? 'done' : 'not done'} | confidence ${x.conf}/5`;
    const sentence = `I like eating at ${fv('exit.place')} because ${fv('exit.why')}.`;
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
    if(allDone('mk', MARKET_TALK.tasks)) markActivityComplete('s5', {score:`${rightCount('mk', MARKET_TALK.tasks)}/${MARKET_TALK.tasks.length}`});
    if(LessonSlides.answer('mi0').done) markActivityComplete('s5b', {score:`${rightCount('mi', [MODEL_IT.pick])}/1`});
    if(done.includes('s6')) markActivityComplete('s6', {completionStatus:'completed'});
    if(done.includes('s6b')) markActivityComplete('s6b', {completionStatus:'completed'});
    if(done.includes('s7')) markActivityComplete('s7', {completionStatus:'completed'});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s8', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  const homeLine = (key, val) => HOMETOWN.frames.find(f=>f.key === key).frame.replace('___', val);
  const homeSentences = () => { const p = getS('home', {}); return HOMETOWN.frames.filter(f=>p[f.key]).map(f=>homeLine(f.key, p[f.key])); };
  function paintHome(slide){
    const box = slide.querySelector('.u7-plan'); if(!box) return;
    const p = getS('home', {});
    HOMETOWN.frames.forEach(f=>{
      const el = box.querySelector(`[data-frame="${f.key}"]`);
      el.innerHTML = h(f.frame).replace('___', p[f.key] ? `<strong>${h(p[f.key])}</strong>` : '<em>___</em>');
    });
    box.querySelectorAll('[data-home]').forEach(b=> b.classList.toggle('sel', p[b.dataset.home] === b.dataset.val));
  }
  const talk = lines => speakItems(lines.map(l=>({text:l.text, opts:VOICE[l.who]})));
  function click(t, slide, deck){
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.talk !== undefined){ talk(MARKET_TALK.lines); return true; }
    if(d.rpmodel !== undefined){ talk(ROLEPLAY_MODEL); return true; }
    if(d.home !== undefined){
      const p = getS('home', {}); p[d.home] = d.val; setS('home', p); paintHome(slide);
      speak(homeLine(d.home, d.val)); return true;
    }
    if(d.homesay !== undefined){ const l = homeSentences(); if(l.length) speakItems(l.map(text=>({text}))); return true; }
    if(d.homemodel !== undefined){ speakItems(HOMETOWN.model.map(text=>({text}))); return true; }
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
    paintHome(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u7', label:'Unit 7 slides', parts:PARTS, refreshPart:5, build, check, click, input, draw,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's8' ? s.title === 'Check yourself' : key === 's5b' ? s.title === 'Model It: AVOID or DO THIS?' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
