/* ===================== UNIT 4 SLIDES =====================
   My School. The lesson itself. The projector, phones and iPads show these same slides
   (engine: js/lesson-slides.js). Content comes from data.js. check() below turns what a checked-in
   student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Places','Grammar','Practice','Listen','Tour','Reflect'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5:5, s5b:5, s6:6, s7:7};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const frames = items => `<div class="pr-frames">${items.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const quizPics = (prefix, items, pictureOf, cls) => `<div class="pr-quiz u4-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u4-qpic">${pictureOf(q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const bubbles = (lines, labels) => `<div class="u4-chat">${lines.map(l=>`<button type="button" class="u4-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels ? labels[l.who] : (l.who === 'A' ? 'Partner A' : 'Partner B'))}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const ICON = {
    to: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    in: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="32" r="9" fill="currentColor"/></svg>',
    at: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 60C19 44 13 35 13 26a19 19 0 0 1 38 0c0 9-6 18-19 34z" fill="currentColor"/><circle cx="32" cy="26" r="8" fill="#fff"/></svg>',
    on: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="5"/><path d="M8 26h48" stroke="currentColor" stroke-width="5"/><path d="M20 6v10M44 6v10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="38" r="3.5" fill="currentColor"/><circle cx="32" cy="38" r="3.5" fill="currentColor"/><circle cx="42" cy="38" r="3.5" fill="currentColor"/><circle cx="22" cy="47" r="3.5" fill="currentColor"/><circle cx="32" cy="47" r="3.5" fill="currentColor"/></svg>',
    write: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="30" height="42" rx="4" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M19 20h16M19 29h16M19 38h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M46 54l-3-9 14-16 6 5-14 16z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="currentColor"/><path d="M8 50c0-11 6-18 14-18s14 7 14 18z" fill="currentColor"/><circle cx="46" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M36 50c1-9 5-15 10-15s9 6 10 15z" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    move: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bridge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 40Q32 4 60 40" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 44h56M16 44V30M32 44V20M48 44V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M52 32H14M28 16 12 32l16 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ear: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 54c-4-6 2-12 2-18 0-10 6-18 16-18s16 8 14 18c-2 8-8 10-8 16 0 6-6 8-10 6" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const bridgeArc = '<svg class="u4-arc" viewBox="0 0 220 70" aria-hidden="true"><path d="M6 64Q110 -14 214 64" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M6 64h208M40 64V38M110 64V14M180 64V38" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';
  const placeGrid = (items, saysOf, cls) => `<div class="u4-trip ${cls || ''}">${items.map(w=>`<button type="button" class="pr-pic" data-say="${h(saysOf(w))}">${photo(w.pic)}<span>${h(w.word)}</span></button>`).join('')}</div>`;
  const hi = (text, word) => h(text).replace(h(word), `<mark>${h(word)}</mark>`);

  function build(add, W){
    const talk = TALKS[0];
    /* ===== Start ===== */
    add(0, 'My School', `<div class="pr-hero">${photo('cover')}<p class="pr-big">Unit 4: Where do you go on campus?</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});

    /* ===== Engage: Campus Photo Talk ===== */
    add(1, 'Campus Photo Talk', `${W.list(PHOTO_TALK.steps)}${chips(PHOTO_TALK.questions)}<p class="pr-note">Six photos. Six places on our campus.</p>`, {tight:true});
    PLACES.forEach((p, i) => add(1, `Photo ${i + 1} of 6`, `<button type="button" class="u4-move" data-say="${h(p.see)}">${photo(p.pic)}<span>${h(p.see)}</span></button><p class="pr-big">What can you see?</p>`, {tight:true, cls:'move'}));
    add(1, 'Tell a partner', `<div class="u4-talk"><div>${chips(PHOTO_TALK.partner.ask)}</div><div>${chips(PHOTO_TALK.partner.say)}</div></div><p class="pr-note">Ask your partner. Answer with a place. Say "Me too!" if it is the same.</p><div class="pr-row">${W.done('s1','We talked about it')}</div>`, {tight:true, cls:'two'});

    /* ===== Places: Point & Say ===== */
    add(2, 'Point & Say: campus places', placeGrid(PLACES, w => w.word), {tight:true, cls:'pics'});
    add(2, 'Point & Say: with a partner', `${W.list(POINT_SAY.steps)}${placeGrid(PLACES.slice(0,3), w => w.word, 'small')}<div class="pr-row">${W.done('s2','We did Point & Say')}</div>`, {tight:true, cls:'pics'});
    add(2, 'What is it?', quizPics('pq', PIC_QUIZ, q=>photo(q.pic), 'four') + W.reveal(), {tight:true});

    /* ===== Grammar and Sentence Review ===== */
    add(3, 'Pattern 1: go to', `<div class="u4-pat">${PATTERN1.map(p=>`<button type="button" class="u4-patcard" data-say="${h(p.say)}">${photo(p.pic)}<span>${hi(p.say, 'to')}</span></button>`).join('')}</div><div class="u4-formula"><b>go</b> <em>to</em> the + place</div>`, {tight:true, cls:'pat'});
    add(3, 'Pattern 2: in and at', `<div class="u4-pp">${PATTERN2.map(p=>`<button type="button" class="u4-ppcard" data-say="${h(p.say)}">${photo(p.pic)}<span>${h(p.a)} <mark>${h(p.prep)}</mark> ${h(p.b)}</span></button>`).join('')}</div><p class="pr-note"><b>IN</b> = inside a room. <b>AT</b> = a place for an activity.</p>`, {tight:true, cls:'pp'});
    add(3, 'Pattern 3: days with on', `<div class="u4-pat">${PATTERN3.map(p=>`<button type="button" class="u4-patcard" data-say="${h(p.say)}">${photo(p.pic)}<span>${h(p.a)} <mark>${h(p.day)}</mark>.</span></button>`).join('')}</div><div class="u4-formula"><em>on</em> + day</div><p class="pr-note">We say "go to class", not "go to the class".</p>`, {tight:true, cls:'pat'});
    add(3, 'Pattern 4: Because Bridge', `<div class="u4-brs">${PATTERN4.map(p=>`<button type="button" class="u4-br" data-say="${h(p.say)}"><span class="a">${h(p.main)}</span><span class="mid"><b>because</b>${bridgeArc}</span><span class="b">${h(p.because)}.</span></button>`).join('')}</div><p class="pr-note">"Because" is a bridge. It connects your place to your reason.</p>`, {tight:true, cls:'brs'});
    add(3, 'To, in, at, on', `<div class="u4-tiao">${TIAO.map(t=>`<div class="u4-tiaocard"><span class="ic">${ICON[t.ic]}</span><b>${h(t.word)}</b><small>${h(t.head)}</small>${t.ex.map(e=>`<button type="button" data-say="${h(e)}">${h(e)}</button>`).join('')}</div>`).join('')}</div>`, {tight:true, cls:'tiao'});
    add(3, 'Match the verb', `${quizGrid('vm', VERB_MATCH, q=>q.verb + ' ...', 'u4-five')}${W.reveal()}<div class="pr-row">${W.done('s3','We matched the verbs')}</div>`, {tight:true, cls:'fix'});

    /* ===== Practice: Guided Speaking and Because Bridge ===== */
    add(4, 'Five sentence frames', `<div class="u4-fr5">${FRAME5.map(f=>`<button type="button" class="u4-f5" data-say="${h(f.say)}"><i>${f.pic ? photo(f.pic) : ICON[f.ic]}</i><b>${h(f.frame)}</b><span>${h(f.say)}</span></button>`).join('')}</div><p class="pr-note">Tap a card to hear an example.</p>`, {tight:true, cls:'fr5'});
    add(4, 'Build your sentences', `<div class="u4-plan">${BUILD.frames.map(f=>{
        const groups = f.key === 'fav'
          ? `<div class="opts">${BUILD.opts.fav.map(o=>`<button type="button" class="pr-chip" data-build="fav" data-val="${h(o)}">${h(o)}</button>`).join('')}</div><div class="opts why">${BUILD.opts.why.map(o=>`<button type="button" class="pr-chip" data-build="why" data-val="${h(o)}">${h(o)}</button>`).join('')}</div>`
          : `<div class="opts">${BUILD.opts[f.key].map(o=>`<button type="button" class="pr-chip" data-build="${f.key}" data-val="${h(o)}">${h(o)}</button>`).join('')}</div>`;
        return `<div class="row" data-row="${f.key}"><p class="fr" data-frame="${f.key}">${h(f.frame)}</p><div class="optwrap">${groups}</div></div>`;
      }).join('')}</div><div class="pr-row"><button type="button" class="pr-btn" data-buildsay>${icon('play',{size:22})} Hear my sentences</button></div>`, {tight:true, cls:'plan'});
    add(4, 'Say it with a partner', `<div class="u4-modelplan">${frames(BUILD.model)}</div><div class="pr-row"><button type="button" class="pr-btn" data-buildmodel>${icon('play',{size:22})} Hear the model</button></div>${W.list(BUILD_STEPS)}<div class="pr-row">${W.done('s4','We shared our sentences')}</div>`, {tight:true, cls:'modelplan'});

    /* ===== Practice: Listening and Model It ===== */
    add(5, `Listen: ${talk.name}`, `<div class="u4-agent"><span>${ICON.ear}</span><b>Listen to Nok and Ben. Where do they go on campus?</b></div>${play(`data-talk="${talk.key}"`, 'Listen')}<p class="pr-big">Then answer four questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="${talk.key}">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'book'});
    add(5, 'Nok and Ben: questions', quizGrid(talk.key, talk.tasks, q=>q.q, 'u4-two3 u4-four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="${talk.key}">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(5, 'Read the talk', `${bubbles(talk.lines, SPEAKERS)}<p class="pr-note">Tap a line to hear it. Read with a partner.</p>`, {tight:true, cls:'chat'});
    add(5, 'Model It: AVOID or DO THIS?', `<div class="u4-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, {A:'Ask', B:'Answer'})}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, {A:'Ask', B:'Answer'})}</div></div>`, {tight:true, cls:'mi'});
    add(5, 'Model It: which is clearer?', `<p class="pr-big">${h(MODEL_IT.pick.q)}</p>${W.choices('mi0', MODEL_IT.pick.options.map(h), MODEL_IT.pick.correct, 'two')}${W.reveal()}<div class="u4-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div>`, {tight:true, cls:'mi2'});

    /* ===== Communicate: Campus Tour Mingle ===== */
    add(6, 'Campus Tour Mingle', `<div class="pr-hero small">${photo('cover')}</div><p class="pr-big">${h(MINGLE.mission)}</p><div class="u4-qs">${MINGLE.questions.map((q,i)=>`<button type="button" data-say="${h(q.q)}"><i>${i+1}</i><b>${h(q.q)}</b><span>${h(q.frame)}</span></button>`).join('')}</div>`, {tight:true, cls:'mission'});
    add(6, 'Watch one talk', `${bubbles(MINGLE.demo, {A:'You', B:'Classmate'})}<p class="pr-note">Your teacher shows one talk. Then you try.</p>`, {tight:true, cls:'chat'});
    add(6, 'How to mingle', `<div class="u4-flow">${MINGLE.steps.map((s,i)=>`<div class="u4-flowstep"><i>${i+1}</i>${ICON[s.ic]}<b>${h(s.head)}</b><span>${h(s.text)}</span></div>`).join('')}</div>${chips(MINGLE_HELP)}`, {tight:true, cls:'flow'});
    add(6, 'Your Campus Tour sheet', `<table class="u4-ws"><thead><tr><th>#</th>${MINGLE.columns.map(c=>`<th>${h(c)}</th>`).join('')}</tr></thead><tbody>${[1,2,3,4,5].map(n=>`<tr><td>${n}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table><p class="pr-note">Use the paper sheet. Write key words. Talk to ${MINGLE_MIN} classmates or more.</p>`, {tight:true, cls:'sheet'});
    add(6, 'Safety Net', `<div class="u4-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><i>${ICON[s.ic]}</i><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(6, 'Mingle time', `<p class="pr-big">Stand up. Ask. Write. Move.</p>${W.clock(1800)}<p class="pr-note">Write the names of ${MINGLE_MIN} classmates you talked to.</p><div class="u4-names">${[0,1,2,3].map(i=>W.field(`mingle.n${i}`, `Classmate ${i+1}`, 'name', 24)).join('')}</div><div class="pr-row">${W.done('s6','I finished the mingle')}</div>`, {tight:true, cls:'sn2'});

    /* ===== Reflect and Assess ===== */
    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(7, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">1. Write two places on your campus.</p><div class="pr-fields">${W.field('exit.p1', 'Place 1', 'for example: library', 30)}${W.field('exit.p2', 'Place 2', 'for example: gym', 30)}</div>
        <p class="pr-label">2. Complete the sentences.</p><p class="u4-exs">I study in the <span>${W.field('exit.study', 'place', 'a place', 24)}</span>.</p><p class="u4-exs">My favorite place is the <span>${W.field('exit.fav', 'place', 'a place', 24)}</span> because <span>${W.field('exit.why', 'reason', 'a reason', 40)}</span>.</p></div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Goodbye', `<p class="pr-huge">Thank you!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: two places, two sentences, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const fv = k => ((getS('fields', {}))[k] || '').trim();
  const exitPlaces = () => [fv('exit.p1'), fv('exit.p2')].filter(Boolean).length;
  const exitSentences = () => !!(fv('exit.study') && fv('exit.fav') && fv('exit.why'));
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-bind^="exit."]').forEach(i=>{ i.readOnly = !!x.sent; });
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = exitPlaces() < 2 ? 'Write two places on your campus.' : !exitSentences() ? 'Finish the sentences.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. See you next class!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const score = `places ${exitPlaces()}/2 | sentences ${exitSentences() ? 'done' : 'not done'} | confidence ${x.conf}/5`;
    const note = x.note.trim() ? `Still hard: ${x.note.trim()}` : '';
    if(note) sendGranularRecord('Exit note', {score: note});
    markActivityComplete('exit', {score, answers: `places: ${fv('exit.p1')}, ${fv('exit.p2')} | I study in the ${fv('exit.study')}. | My favorite place is the ${fv('exit.fav')} because ${fv('exit.why')}.`});
    deck.paint();
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  const mingleNames = () => [0,1,2,3].filter(i => fv(`mingle.n${i}`)).length;
  function check(){
    const done = getS('done', []);
    if(done.includes('s1')) markActivityComplete('s1', {completionStatus:'reached'});
    if(done.includes('s2') && allDone('pq', PIC_QUIZ)) markActivityComplete('s2', {score:`${rightCount('pq', PIC_QUIZ)}/${PIC_QUIZ.length}`});
    if(done.includes('s3') && allDone('vm', VERB_MATCH)) markActivityComplete('s3', {score:`Verb match ${rightCount('vm', VERB_MATCH)}/${VERB_MATCH.length}`});
    if(done.includes('s4')) markActivityComplete('s4', {completionStatus:'completed'});
    const t = TALKS[0];
    if(allDone(t.key, t.tasks)) markActivityComplete('s5', {score:`${rightCount(t.key, t.tasks)}/${t.tasks.length}`});
    if(LessonSlides.answer('mi0').done) markActivityComplete('s5b', {score:`${rightCount('mi', [MODEL_IT.pick])}/1`});
    if(done.includes('s6')) markActivityComplete('s6', {score:`${mingleNames()} classmates`, completionStatus: mingleNames() >= MINGLE_MIN ? 'completed' : 'partial'});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s7', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  const buildSay = (key, val) => {
    const b = getS('build', {});
    if(key === 'go') return `I go to the ${val}.`;
    if(key === 'study') return `I study in the ${val}.`;
    if(key === 'eat') return `I eat at the ${val}.`;
    if(key === 'day') return `I go to class on ${val}.`;
    if(key === 'fav') return `My favorite place is the ${val}${b.why ? ' because ' + b.why : ''}.`;
    return b.fav ? `My favorite place is the ${b.fav} because ${val}.` : `Because ${val}.`;
  };
  const buildSentences = () => {
    const b = getS('build', {});
    const out = ['go','study','eat','day'].filter(k=>b[k]).map(k=>buildSay(k, b[k]));
    if(b.fav) out.push(buildSay('fav', b.fav));
    return out;
  };
  function paintBuild(slide){
    const box = slide.querySelector('.u4-plan'); if(!box) return;
    const b = getS('build', {});
    BUILD.frames.forEach(f=>{
      const el = box.querySelector(`[data-frame="${f.key}"]`);
      let t = h(f.frame);
      const blank = v => v ? `<strong>${h(v)}</strong>` : '<em>___</em>';
      if(f.key === 'fav') t = t.replace('___', blank(b.fav)).replace('___', blank(b.why));
      else t = t.replace('___', blank(b[f.key]));
      el.innerHTML = t;
    });
    box.querySelectorAll('[data-build]').forEach(x=> x.classList.toggle('sel', b[x.dataset.build] === x.dataset.val));
  }
  function click(t, slide, deck){
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.talk){ const talk = TALKS.find(x=>x.key === d.talk); speakItems(talk.lines.map(l=>({text:l.text, opts:VOICE[l.who]}))); return true; }
    if(d.build !== undefined){
      const b = getS('build', {}); b[d.build] = d.val; setS('build', b); paintBuild(slide);
      speak(buildSay(d.build, d.val)); return true;
    }
    if(d.buildsay !== undefined){ const l = buildSentences(); if(l.length) speakItems(l.map(text=>({text}))); return true; }
    if(d.buildmodel !== undefined){ speakItems(BUILD.model.map(text=>({text}))); return true; }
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
    paintBuild(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u4', label:'Unit 4 slides', parts:PARTS, refreshPart:5, build, check, click, input, draw,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's7' ? s.title === 'Check yourself' : key === 's5b' ? s.title === 'Model It: AVOID or DO THIS?' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
