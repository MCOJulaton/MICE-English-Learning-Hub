/* ===================== UNIT 6 SLIDES =====================
   Food and Eating. The lesson itself. The projector, phones and iPads show
   these same slides (engine: js/lesson-slides.js). Content comes from data.js. check() below turns
   what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Words','Grammar','Order','Listen','Mingle','Reflect'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5:5, s5b:5, s6:6, s7:7};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const quizPics = (prefix, items, pictureOf, cls) => `<div class="pr-quiz u6-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u6-qpic">${pictureOf(q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  /* A line of a talk. data-vsay = "A|text": tap to hear it in that person's voice. */
  const bubble = l => `<button type="button" class="u6-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${l.who === 'A' ? 'Agent' : 'Customer'}</i><span>${h(l.text)}</span></button>`;
  const bubbles = (lines, labels) => `<div class="u6-chat">${lines.map(l=>`<button type="button" class="u6-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels ? labels[l.who] : (l.who === 'A' ? 'Agent' : 'Customer'))}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const ICON = {
    write: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="30" height="42" rx="4" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M19 20h16M19 29h16M19 38h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M46 54l-3-9 14-16 6 5-14 16z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="currentColor"/><path d="M8 50c0-11 6-18 14-18s14 7 14 18z" fill="currentColor"/><circle cx="46" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M36 50c1-9 5-15 10-15s9 6 10 15z" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    move: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    food: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 30h52c0 14-10 24-26 24S6 44 6 30z" fill="currentColor"/><path d="M18 22c0-5 6-5 6-10M30 22c0-5 6-5 6-10M42 22c0-5 6-5 6-10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
    cup: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 14h36l-4 40H18z" fill="currentColor"/><path d="M38 4l4 10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M18 26h28" stroke="#fff" stroke-width="4"/></svg>',
    bill: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6h36v52l-6-5-6 5-6-5-6 5-6-5-6 5z" fill="currentColor"/><path d="M22 18h20M22 28h20M22 38h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
    plane: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M58 8 6 28l16 7 6 17 8-11 12 9z" fill="currentColor"/><path d="M22 35 58 8 28 40z" fill="#fff" opacity=".45"/></svg>',
    bus: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="10" width="48" height="38" rx="8" fill="currentColor"/><rect x="13" y="16" width="38" height="14" rx="3" fill="#fff"/><circle cx="20" cy="42" r="3" fill="#fff"/><circle cx="44" cy="42" r="3" fill="#fff"/><rect x="14" y="50" width="8" height="6" fill="currentColor"/><rect x="42" y="50" width="8" height="6" fill="currentColor"/></svg>',
    bridge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 40Q32 4 60 40" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 44h56M16 44V30M32 44V20M48 44V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M52 32H14M28 16 12 32l16 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8.5 17.5 19 2.7-13.8 13.4 3.3 19L32 48.7 15 57.6l3.3-19L4.5 25.2l19-2.7z" fill="currentColor"/></svg>',
    wish: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" fill="currentColor"/><path d="M50 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="currentColor"/></svg>'
  };
  const bridgeArc = '<svg class="u6-arc" viewBox="0 0 220 70" aria-hidden="true"><path d="M6 64Q110 -14 214 64" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M6 64h208M40 64V38M110 64V14M180 64V38" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';

  const customerLabels = {A:'Waiter', B:'Customer'};
  const shelfSentence = (w, on) => on ? `We have some ${w}.` : `We don’t have any ${w}.`;

  function build(add, W){
    /* ===== Start and Engage ===== */
    add(0, 'Food and Eating', `<div class="pr-hero">${photo('hero')}<p class="pr-big">Unit 6: What would you like?</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});
    add(1, 'Spicy, Sweet or Healthy?', `<div class="u6-two three">${CHOICE.foods.map(p=>`<button type="button" class="u6-place" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.label)}</b></button>`).join('')}</div>${W.list(CHOICE.steps.slice(1,2))}<p class="pr-note">Tap a photo to hear the sentence.</p>`, {tight:true, cls:'two'});
    add(1, 'Tell a partner', `<div class="u6-two three small">${CHOICE.foods.map(p=>`<div class="u6-place static">${photo(p.pic)}<b>${h(p.label)}</b></div>`).join('')}</div><div class="u6-talk"><div>${chips(CHOICE.prompts)}</div><div>${chips(CHOICE.answers)}</div></div><div class="pr-row">${W.done('s1','We talked about it')}</div>`, {tight:true, cls:'two'});

    /* ===== Words: six dining words ===== */
    add(2, 'Six dining words', `<div class="u6-six">${WORDS.map(w=>`<button type="button" class="u6-patcard" data-say="${h(w.word)}. ${h(w.ex)}">${photo(w.pic)}<b>${h(w.word)}</b><span>${h(w.ex)}</span></button>`).join('')}</div><p class="pr-note">Tap a card. Hear the word and the sentence. Say them.</p>`, {tight:true, cls:'six'});
    add(2, 'Odd One Out', `${Games.odd('oo', ODD_ROUNDS.map(r => ({items:r.items.map(k => ({file:PIC[k].file, alt:PIC[k].alt, word:ODD_WORDS[k]})), odd:r.odd, say:r.say})))}${W.list(ODD_STEPS)}<div class="pr-row">${W.done('s2','We played Odd One Out')}</div>`, {tight:true, cls:'oddslide'});
    add(2, 'What is it?', quizPics('pq', PIC_QUIZ, q=>photo(q.pic), 'four') + W.reveal(), {tight:true});

    /* ===== Grammar Support ===== */
    add(3, 'Polite ordering', `<div class="u6-pat">${ORDER_FRAMES.map(p=>`<button type="button" class="u6-patcard" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.frame)}</b><span>${h(p.say)}</span></button>`).join('')}</div><p class="pr-note">Tap a card to hear the sentence. The waiter says:</p>${chips(WAITER_SAYS.map(x=>x.say))}`, {tight:true, cls:'pat'});
    add(3, 'Say please', `<div class="u6-vs"><div class="ok"><i>✓</i>${POLITE_RULE.good.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}<small>I’d like ___, please. &nbsp;|&nbsp; Can I have ___, please?</small></div><div class="no"><i>✗</i><p>${h(POLITE_RULE.bad)}</p><small>${h(POLITE_RULE.note)}</small></div></div>`, {tight:true, cls:'vs'});
    add(3, 'some or any?', `<div class="u6-sa"><div class="yes"><h3>Yes: some</h3>${SOME_ANY.yes.map(x=>`<button type="button" data-say="${h(x.say)}">${h(x.say)}</button>`).join('')}</div><div class="no"><h3>No: any</h3>${SOME_ANY.no.map(x=>`<button type="button" data-say="${h(x.say)}">${h(x.say)}</button>`).join('')}</div><div class="ask"><h3>Question: any</h3>${SOME_ANY.ask.map(x=>`<button type="button" data-say="${h(x.say)}">${h(x.say)}</button>`).join('')}</div></div><p class="pr-note">${h(SOME_ANY.note)}</p>`, {tight:true, cls:'sa'});
    add(3, 'Cafe Shelf', `<div class="u6-shelf">${SHELF.map((x,i)=>`<button type="button" class="u6-shelfcard" data-shelf="${i}" aria-pressed="true">${photo(x.pic)}<b>${h(x.word)}</b><i data-shelftag>in stock</i></button>`).join('')}</div><p class="u6-shelfline" data-shelfline></p><div class="pr-row"><button type="button" class="pr-btn" data-shelfsay>${icon('play',{size:22})} Hear the shelf</button></div>${W.list(SHELF_STEPS)}`, {tight:true, cls:'shelfslide'});
    add(3, 'Prices: hear and pick', `<div class="pr-quiz four u6-price">${LISTEN_TOTAL.map((q,n)=>`<div data-q="pr${n}"><p><button type="button" class="pr-chip" data-say="${h(q.say)}">${icon('play',{size:22})} Hear it</button></p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>${W.reveal()}<div class="u6-tip">${PRICE_TIP.map(t=>`<button type="button" data-say="${h(t.say)}"><b>${h(t.text)}</b><span>${h(t.note)}</span></button>`).join('')}</div>`, {tight:true, cls:'price'});
    add(3, 'Menu Maths', `${quizGrid('mm', MENU_MATHS, q=>q.q, 'u6-three3')}${W.reveal()}<div class="pr-row">${W.done('s3','We practiced prices')}</div>`, {tight:true});

    /* ===== Order: Build your order and Because Bridge ===== */
    add(4, 'Build your order', `<div class="u6-plan">${ORDER.frames.map(f=>`<div class="row" data-row="${f.key}"><p class="fr" data-frame="${f.key}">${h(f.frame)}</p><div class="opts">${ORDER[f.key].map(o=>`<button type="button" class="pr-chip" data-order="${f.key}" data-val="${h(o)}">${h(o)}</button>`).join('')}</div></div>`).join('')}</div><div class="pr-row"><button type="button" class="pr-btn" data-ordersay>${icon('play',{size:22})} Hear my order</button></div>${W.list(ORDER_STEPS)}`, {tight:true, cls:'plan'});
    add(4, 'Model order', `<div class="u6-modelplan"><div class="pics">${photo('friedrice')}${photo('drinks')}${photo('paybill')}</div>${frames(ORDER.model)}</div><div class="pr-row"><button type="button" class="pr-btn" data-ordermodel>${icon('play',{size:22})} Hear the model</button></div><p class="pr-note">Now say your order to a partner. Your partner is the waiter. Then switch.</p><div class="pr-row">${W.done('s4','We said our orders')}</div>`, {tight:true, cls:'modelplan'});

    /* ===== Listen: Ordering at the Campus Cafe, Model It ===== */
    add(5, CAFE_TALK.title, `<div class="pr-hero small">${photo('cafeteria')}</div>${play('data-cafe="1"', 'Listen')}<p class="pr-big">Listen. Then answer four questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-cafe="2">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'book'});
    add(5, 'Campus Cafe: questions', quizGrid('cf', CAFE_TALK.tasks, q=>q.q, 'four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-cafe="2">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(5, 'Model It: AVOID or DO THIS?', `<div class="u6-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, customerLabels)}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, customerLabels)}</div></div><div class="u6-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s5b','I can hear the difference')}</div>`, {tight:true, cls:'mi'});

    /* ===== Mingle: Cafe Rush ===== */
    add(6, 'Cafe Rush', `<div class="pr-hero small">${photo('restaurant')}</div><p class="pr-big">${h(RUSH.mission)}</p><div class="u6-qs">${RUSH.cards.map((q,i)=>`<button type="button" data-say="${h(q.q)}"><i>${i+1}</i><b>${h(q.q)}</b><span>${h(q.frame)}</span></button>`).join('')}</div>`, {tight:true, cls:'mission'});
    add(6, 'Watch one order', `${bubbles(RUSH.demo, customerLabels)}<p class="pr-note">Your teacher shows one order. Then you try.</p>`, {tight:true, cls:'chat long'});
    add(6, 'How Cafe Rush works', `${W.list(RUSH.steps)}${chips(RUSH_HELP)}`, {tight:true, cls:'flow'});
    add(6, 'The Sunny Café menu', `<div class="u6-menu">${MENU.map(c=>`<div><h3>${h(c.cat)}</h3>${c.items.map(([n,p])=>`<p><span>${h(n)}</span><b>${p}</b></p>`).join('')}</div>`).join('')}</div><p class="pr-note">Prices are in baht. The waiter adds the prices.</p>`, {tight:true, cls:'menu'});
    add(6, 'Safety Net', `<div class="u6-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><i>${ICON[s.ic]}</i><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(6, 'Your order slip', `<div class="g-two">${Games.peek('os', ORDER_SLIPS, 'your order slip')}<div class="g-say"><p>Customer: hold the slip. Do not show it. Order from the slip.</p>${chips(['What would you like?', 'Anything else?', 'Can I have the bill, please?', 'The total is ___ baht.'])}</div></div>`, {tight:true, cls:'wish'});
    add(6, 'Cafe Rush: go!', `${Games.rounds('cr', RUSH_ROUNDS, RUSH_SECS)}<div class="pr-row">${W.done('s6','I finished Cafe Rush')}</div>`, {tight:true, cls:'sn2'});

    /* ===== Reflect and Assess ===== */
    add(7, 'Your real restaurant video', `${W.list(REAL.steps)}<div class="pr-row"><a class="pr-btn" href="${REAL.link}" target="_blank" rel="noopener">Open the video assignment →</a></div>`, {tight:true, cls:'round2'});
    add(7, 'Peer Feedback: 1 Star and 1 Wish', `${W.list(FEEDBACK.steps)}<div class="u6-fb"><div class="star"><span>${ICON.star}</span><h3>1 Star</h3>${FEEDBACK.star.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="wish"><span>${ICON.wish}</span><h3>1 Wish</h3>${FEEDBACK.wish.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div><div class="pr-row">${W.done('s7','We gave feedback')}</div>`, {tight:true, cls:'fb'});
    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(7, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">1. Write a food and a drink.</p><div class="pr-fields">${EXIT_CFG.words.map((w,i)=>W.field(`exit.w${i}`, w, i ? 'for example: juice' : 'for example: rice', 20)).join('')}</div>
        <p class="pr-label">2. Complete your order.</p><p class="u6-exs">${h(EXIT_CFG.sentence.a)} <span>${W.field('exit.order', 'order', 'a food and a drink', 40)}</span>${h(EXIT_CFG.sentence.b)}</p></div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Goodbye', `<p class="pr-huge">Enjoy your meal!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: two words, one sentence, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const fv = k => ((getS('fields', {}))[k] || '').trim();
  const exitWords = () => [fv('exit.w0'), fv('exit.w1')].filter(Boolean).length;
  const exitSentence = () => !!fv('exit.order');
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-bind^="exit."]').forEach(i=>{ i.readOnly = !!x.sent; });
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = exitWords() < 2 ? 'Write a food and a drink.' : !exitSentence() ? 'Finish your order.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. Enjoy your meal!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const score = `words ${exitWords()}/2 | sentence ${exitSentence() ? 'done' : 'not done'} | confidence ${x.conf}/5`;
    const sentence = `I’d like ${fv('exit.order')}, please.`;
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
    if(done.includes('s2') && allDone('pq', PIC_QUIZ)) markActivityComplete('s2', {score:`Quiz ${rightCount('pq', PIC_QUIZ)}/${PIC_QUIZ.length}`});
    if(done.includes('s3')) markActivityComplete('s3', {score:`Prices ${rightCount('pr', LISTEN_TOTAL)}/${LISTEN_TOTAL.length} | Menu Maths ${rightCount('mm', MENU_MATHS)}/${MENU_MATHS.length}`});
    if(done.includes('s4')) markActivityComplete('s4', {completionStatus:'completed'});
    if(allDone('cf', CAFE_TALK.tasks)) markActivityComplete('s5', {score:`${rightCount('cf', CAFE_TALK.tasks)}/${CAFE_TALK.tasks.length}`});
    if(done.includes('s5b')) markActivityComplete('s5b', {completionStatus:'completed'});
    if(done.includes('s6')) markActivityComplete('s6', {completionStatus:'completed'});
    if(done.includes('s7')) markActivityComplete('s7', {completionStatus:'completed'});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s8', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  const orderSentences = () => {
    const p = getS('order', {});
    return [
      p.main ? `I’d like ${p.main}, please.` : '',
      p.drink ? `Can I have ${p.drink}, please?` : '',
      p.why ? `I choose it because ${p.why}.` : ''
    ].filter(Boolean);
  };
  function paintOrder(slide){
    const box = slide.querySelector('.u6-plan'); if(!box) return;
    const p = getS('order', {});
    ORDER.frames.forEach(f=>{
      const el = box.querySelector(`[data-frame="${f.key}"]`), val = p[f.key];
      el.innerHTML = h(f.frame).replace('___', val ? `<strong>${h(val)}</strong>` : '<em>___</em>');
    });
    box.querySelectorAll('[data-order]').forEach(b=> b.classList.toggle('sel', p[b.dataset.order] === b.dataset.val));
  }
  /* Cafe Shelf: each item is in stock or sold out. */
  const shelfState = () => getS('shelf', SHELF.map(()=>true));
  function paintShelf(slide){
    const box = slide.querySelector('.u6-shelf'); if(!box) return;
    const st = shelfState();
    box.querySelectorAll('[data-shelf]').forEach(b=>{ const on = st[+b.dataset.shelf] !== false; b.classList.toggle('out', !on); b.setAttribute('aria-pressed', on); b.querySelector('[data-shelftag]').textContent = on ? 'in stock' : 'sold out'; });
    const line = slide.querySelector('[data-shelfline]');
    if(line) line.innerHTML = SHELF.map((x,i)=> `<span class="${st[i] !== false ? 'in' : 'out'}">${h(shelfSentence(x.word, st[i] !== false))}</span>`).join('');
  }
  function click(t, slide, deck){
    if(Games.click(t, slide, deck)) return true;
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.cafe !== undefined){ speakItems(CAFE_TALK.lines.map(l=>({text:l.text, opts:VOICE[l.who]}))); return true; }
    if(d.shelf !== undefined){ const st = shelfState().slice(); const i = +d.shelf; st[i] = !(st[i] !== false); setS('shelf', st); paintShelf(slide); speak(shelfSentence(SHELF[i].word, st[i])); return true; }
    if(d.shelfsay !== undefined){ const st = shelfState(); speakItems(SHELF.map((x,i)=>({text:shelfSentence(x.word, st[i] !== false)}))); return true; }
    if(d.order !== undefined){
      const p = getS('order', {}); p[d.order] = d.val; setS('order', p); paintOrder(slide);
      speak(d.order === 'main' ? `I’d like ${d.val}, please.` : d.order === 'drink' ? `Can I have ${d.val}, please?` : `I choose it because ${d.val}.`); return true;
    }
    if(d.ordersay !== undefined){ const l = orderSentences(); if(l.length) speakItems(l.map(text=>({text}))); return true; }
    if(d.ordermodel !== undefined){ speakItems(ORDER.model.map(text=>({text}))); return true; }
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
    paintOrder(sl);
    paintShelf(sl);
    Games.paint(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u6', label:'Unit 6 slides', parts:PARTS, refreshPart:5, build, check, click, input, draw, stop: Games.stop,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's8' ? s.title === 'Check yourself' : key === 's5b' ? s.title === 'Model It: AVOID or DO THIS?' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
