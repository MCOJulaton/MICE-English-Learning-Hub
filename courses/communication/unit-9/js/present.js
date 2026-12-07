/* ===================== UNIT 9 SLIDES =====================
   Agree, Disagree and Discuss. The lesson itself. The projector, phones and iPads show these same
   slides (engine: js/lesson-slides.js). Content comes from data.js.
   check() below turns what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Words','Grammar','Speak','Listen','Mingle','Trend','Reflect'];
  const SECTION_PART = {s1:1, s2:2, s3:3, s4:4, s5:5, s5b:5, s6:6, s6b:7, s7:8};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}${q.why ? `<small class="u9-why pr-after">${h(q.why)}</small>` : ''}</div>`).join('')}</div>`;
  const quizPics = (prefix, items, pictureOf, cls) => `<div class="pr-quiz u9-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u9-qpic">${pictureOf(q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  /* A line of a talk. data-vsay = "A|text": tap to hear it in that person's voice. */
  const bubbles = (lines, labels) => `<div class="u9-chat">${lines.map(l=>`<button type="button" class="u9-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels[l.who])}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;
  const PAIR = {A:'Student A', B:'Student B'};

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const thumb = '<path d="M6 28h11v28H6z" fill="currentColor"/><path d="M21 56V29l11-21c5 0 8 4 7 9l-3 10h16c5 0 8 4 7 9l-4 16c-1 5-4 7-9 7z" fill="currentColor"/>';
  const ICON = {
    opinion: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 38c-8 0-13-5-13-11s5-11 12-11c2-6 8-10 15-10 8 0 14 5 15 11 7 0 12 5 12 11s-5 10-12 10z" fill="currentColor"/><circle cx="16" cy="48" r="5" fill="currentColor"/><circle cx="8" cy="58" r="3" fill="currentColor"/><circle cx="24" cy="27" r="3.5" fill="#fff"/><circle cx="34" cy="27" r="3.5" fill="#fff"/><circle cx="44" cy="27" r="3.5" fill="#fff"/></svg>',
    agree: `<svg viewBox="0 0 64 64" aria-hidden="true">${thumb}</svg>`,
    disagree: `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(180 32 32)">${thumb}</g></svg>`,
    discuss: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 8h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H20l-10 8v-8H6a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="currentColor"/><path d="M28 26h30a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4h-4v8l-10-8H28a4 4 0 0 1-4-4V30a4 4 0 0 1 4-4z" fill="currentColor" opacity=".55"/></svg>',
    idea: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 10a16 16 0 0 0-9 29c2 2 3 4 3 7v2h12v-2c0-3 1-5 3-7a16 16 0 0 0-9-29z" fill="currentColor"/><rect x="25" y="51" width="14" height="4" rx="2" fill="currentColor"/><rect x="27" y="57" width="10" height="4" rx="2" fill="currentColor"/><path d="M32 2v3M10 14l3 2M54 14l-3 2M4 30h4M56 30h4" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    respect: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M2 26l12-8 10 4-12 18-10-6z" fill="currentColor"/><path d="M62 26l-12-8-12 6 12 16 12-6z" fill="currentColor" opacity=".55"/><path d="M16 40l10-14 10-4 14 14c2 2 0 5-2 4l-8-6 6 8c1 2-1 4-3 3l-7-6 4 6c1 2-1 4-3 3l-5-5 2 4c1 2-2 3-3 2z" fill="currentColor"/></svg>',
    polite: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 8h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H28l-14 12V44H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="currentColor"/><path d="M32 36c-9-6-12-10-12-14a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 4-3 8-12 14z" fill="#fff"/></svg>',
    write: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="30" height="42" rx="4" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M19 20h16M19 29h16M19 38h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M46 54l-3-9 14-16 6 5-14 16z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="currentColor"/><path d="M8 50c0-11 6-18 14-18s14 7 14 18z" fill="currentColor"/><circle cx="46" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M36 50c1-9 5-15 10-15s9 6 10 15z" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    agreeup: `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(0 -2) scale(.55)">${thumb}</g><g transform="translate(64 66) rotate(180) scale(.55)">${thumb}</g></svg>`,
    move: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32h40M34 16l18 16-18 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8.5 17.5 19 2.7-13.8 13.4 3.3 19L32 48.7 15 57.6l3.3-19L4.5 25.2l19-2.7z" fill="currentColor"/></svg>',
    wish: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" fill="currentColor"/><path d="M50 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="currentColor"/></svg>'
  };
  const iconCard = (ic, cls) => `<span class="u9-ic ${cls || ic}">${ICON[ic]}</span>`;
  const trends = small => `<div class="u9-trends${small ? ' small' : ''}">${TRENDS.map(t=>`<button type="button" class="u9-trend" data-say="${h(t.trend)}">${photo(t.pic)}<b>${h(t.trend)}</b></button>`).join('')}</div>`;

  function build(add, W){
    /* ===== Start and Engage ===== */
    add(0, 'Agree, Disagree and Discuss', `<div class="pr-hero">${photo('hero')}<p class="pr-big">Unit 9: What do you think?</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});
    add(1, 'Opinion Corners', `<div class="u9-walls"><div class="wall ok">${ICON.agree}<b>AGREE wall</b></div><div class="u9-stmtbox"><p class="u9-stmt" data-stmt-show></p><div class="u9-stmtnums">${CORNERS.statements.map((s,i)=>`<button type="button" data-stmt="${i}" aria-label="Sentence ${i+1}">${i+1}</button>`).join('')}</div></div><div class="wall no">${ICON.disagree}<b>DISAGREE wall</b></div></div>${W.list(CORNERS.steps)}`, {tight:true, cls:'corners'});
    add(1, 'On your wall: say why', `<div class="u9-two">${FRAMES.slice(1).map(f=>`<button type="button" class="u9-fcard ${f.key}" data-say="${h(f.say)}">${iconCard(f.key)}<b>${h(f.frame)}</b><span>${h(f.say)}</span></button>`).join('')}</div>${chips(CORNERS.answers)}<div class="pr-row">${W.done('s1','We said agree or disagree')}</div>`, {tight:true, cls:'onwall'});

    /* ===== Words: Point & Say ===== */
    add(2, 'Point & Say: opinion words', `<div class="u9-icons">${WORDS.map(w=>`<button type="button" class="u9-icard" data-say="${h(w.word)}. ${h(w.ex)}">${iconCard(w.ic)}<b>${h(w.word)}</b><span>${h(w.ex)}</span></button>`).join('')}</div>`, {tight:true, cls:'icons'});
    add(2, 'Point & Say: with a partner', `${W.list(POINT_SAY.steps)}<div class="u9-icons mini">${WORDS.map(w=>`<button type="button" class="u9-icard" data-say="${h(w.word)}">${iconCard(w.ic)}</button>`).join('')}</div><div class="pr-row">${W.done('s2','We did Point & Say')}</div>`, {tight:true});
    add(2, 'What is it?', quizPics('pq', PIC_QUIZ, q=>iconCard(q.ic), 'four') + W.reveal(), {tight:true});

    /* ===== Grammar and Sentence Review ===== */
    add(3, 'Three opinion frames', `<div class="u9-frames">${FRAMES.map(f=>`<button type="button" class="u9-fcard ${f.key}" data-say="${h(f.say)}">${iconCard(f.key === 'think' ? 'opinion' : f.key)}<i>${h(f.head)}</i><b>${h(f.frame)}</b><span>${h(f.say)}</span></button>`).join('')}</div><button type="button" class="u9-polite" data-say="${h(POLITE.say)}"><i>More polite (optional)</i><b>${h(POLITE.frame)}</b></button>`, {tight:true, cls:'frames'});
    add(3, 'Where does is go?', `<div class="u9-order">${THINK_RULE.parts.map((p,i)=>`<div class="u9-part p${i}"><b>${h(p)}</b><small>${h(THINK_RULE.labels[i])}</small></div>`).join('<i>+</i>')}</div><p class="pr-big">${h(THINK_RULE.note)}</p>${chips(THINK_RULE.more)}<p class="pr-note">${h(THINK_RULE.agree)}</p>`, {tight:true, cls:'order'});
    add(3, 'Fix the Frame', `${quizGrid('fx', FIX_FRAME, q=>q.wrong, 'u9-fix')}${W.reveal()}<div class="pr-row">${W.done('s3','We checked the grammar')}</div>`, {tight:true, cls:'fix'});

    /* ===== Speak: Opinion Chains and Because Bridge ===== */
    add(4, 'My opinion', `<div class="u9-plan">${OPINION.frames.map(f=>`<div class="row"><p class="fr" data-frame="${f.key}">${h(f.frame)}</p><div class="opts">${OPINION[f.key].map(o=>`<button type="button" class="pr-chip" data-op="${f.key}" data-val="${h(o)}">${h(o)}</button>`).join('')}</div></div>`).join('')}</div><p class="u9-opline" data-opline></p><div class="pr-row"><button type="button" class="pr-btn" data-opsay>${icon('play',{size:22})} Hear my opinion</button></div>`, {tight:true, cls:'plan'});
    add(4, 'Opinion chain', `<div class="u9-side">${photo('team')}${W.list(CHAIN.steps)}</div>`, {tight:true, cls:'side'});
    add(4, 'Opinion chain: watch', `${bubbles(CHAIN.model, PAIR)}<div class="pr-row"><button type="button" class="pr-btn" data-chain>${icon('play',{size:22})} Hear the chain</button></div><p class="pr-note">Now make a chain in your group. Use the topics on the last slide.</p><div class="pr-row">${W.done('s4','We made an opinion chain')}</div>`, {tight:true, cls:'chat'});

    /* ===== Listen: Planning a Class Project, Model It ===== */
    add(5, PROJECT_TALK.title, `<div class="pr-hero small">${photo('project')}</div>${play('data-talk="1"', 'Listen')}<p class="pr-big">Mai and Ken plan a project. Listen. Then answer four questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'talk'});
    add(5, 'Planning a Class Project: questions', quizGrid('lp', PROJECT_TALK.tasks, q=>q.q, 'four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(5, 'Read the talk', `${bubbles(PROJECT_TALK.lines, PROJECT_TALK.who)}<p class="pr-note">Tap a line to hear it. Find "I agree" and "I disagree". Read with a partner.</p>`, {tight:true, cls:'chat long'});
    add(5, 'Model It: AVOID or DO THIS?', `<div class="u9-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, PAIR)}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, PAIR)}</div></div>`, {tight:true, cls:'mi'});
    add(5, 'Model It: which is polite?', `<p class="pr-big">${h(MODEL_IT.pick.q)}</p>${W.choices('mi0', MODEL_IT.pick.options.map(h), MODEL_IT.pick.correct, 'two')}${W.reveal()}<div class="u9-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div>`, {tight:true, cls:'mi2'});

    /* ===== Mingle: The Great Opinion Exchange ===== */
    add(6, 'The Great Opinion Exchange', `<p class="pr-big">${h(EXCHANGE.mission)}</p><div class="u9-topics">${EXCHANGE.topics.map((t,i)=>`<button type="button" data-say="${h(t.s)} What do you think?"><i>${i+1}</i><b>${h(t.t)}</b><span>${h(t.s)}</span></button>`).join('')}</div>`, {tight:true, cls:'mission'});
    add(6, 'Watch one talk', `${bubbles(EXCHANGE.demo, PAIR)}<p class="pr-note">Your teacher shows one talk. Then you try.</p>`, {tight:true, cls:'chat long'});
    add(6, 'How to mingle', `<div class="u9-flow">${EXCHANGE.steps.map((s,i)=>`<div class="u9-flowstep"><i>${i+1}</i>${ICON[s.ic]}<b>${h(s.head)}</b><span>${h(s.text)}</span></div>`).join('')}</div>${chips(EXCHANGE_HELP)}`, {tight:true, cls:'flow'});
    add(6, 'Your opinion sheet', `<table class="u9-ws"><thead><tr><th>#</th>${EXCHANGE.columns.map(c=>`<th>${h(c)}</th>`).join('')}</tr></thead><tbody>${[1,2,3,4].map(n=>`<tr><td>${n}</td>${EXCHANGE.columns.map(()=>'<td></td>').join('')}</tr>`).join('')}</tbody></table><p class="pr-note">Use the paper sheet. Write four classmates. Say "I agree" one time and "I disagree" one time.</p>`, {tight:true, cls:'sheet'});
    add(6, 'Safety Net', `<div class="u9-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}">${iconCard(s.ic)}<b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(6, 'Mingle time', `<p class="pr-big">Stand up. Ask. Agree or disagree. Write. Move.</p>${W.clock(1200)}<div class="u9-sn mini">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.say)}"><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s6','I finished the mingle')}</div>`, {tight:true, cls:'sn2'});

    /* ===== Trend: Trend Talk ===== */
    add(7, 'Trend Talk', `${trends()}<div class="u9-tsteps">${TREND_STEPS.map((s,i)=>`<button type="button" class="${s.who === 'A' ? 'a' : 'b'}" data-vsay="${s.who}|${h(s.text)}"><i>${i+1}</i><b>${h(s.head)}</b><span>${h(s.text)}</span></button>`).join('')}</div>`, {tight:true, cls:'trend'});
    add(7, 'Watch the model', `<div class="u9-mi both"><div class="good"><h3>${ICON.agree} Agree</h3>${bubbles(TREND_MODEL_AGREE, PAIR)}<button type="button" class="pr-btn" data-tm="agree">${icon('play',{size:22})} Hear it</button></div><div class="good alt"><h3>${ICON.disagree} Disagree politely</h3>${bubbles(TREND_MODEL_DISAGREE, PAIR)}<button type="button" class="pr-btn" data-tm="disagree">${icon('play',{size:22})} Hear it</button></div></div>`, {tight:true, cls:'mi tm'});
    add(7, 'Trend talk time', `${trends(true)}${W.list(TREND_TIME)}${chips(TREND_WORDS)}${W.clock(480)}<div class="pr-row">${W.done('s6b','We talked about trends')}</div>`, {tight:true, cls:'trend2'});
    add(7, 'Round 2: your video', `${W.list(ROUND2.steps)}<p class="pr-note">${h(ROUND2.note)}</p><div class="pr-row"><a class="pr-btn" href="${ROUND2.link}" target="_blank" rel="noopener">Open the video assignment →</a></div>`, {tight:true, cls:'round2'});

    /* ===== Reflect and Assess ===== */
    add(8, 'Peer Feedback: 1 Star and 1 Wish', `${W.list(FEEDBACK.steps)}<div class="u9-fb"><div class="star"><span>${ICON.star}</span><h3>1 Star</h3>${FEEDBACK.star.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="wish"><span>${ICON.wish}</span><h3>1 Wish</h3>${FEEDBACK.wish.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div><div class="pr-row">${W.done('s7','We gave feedback')}</div>`, {tight:true, cls:'fb'});
    add(8, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(8, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">1. Write one way to agree and one way to disagree.</p><div class="pr-fields">${W.field('exit.agree', EXIT_CFG.agree.label, EXIT_CFG.agree.ph, 60)}${W.field('exit.disagree', EXIT_CFG.disagree.label, EXIT_CFG.disagree.ph, 60)}</div>
        <p class="pr-label">2. Write your opinion with because.</p><p class="u9-exs">${h(EXIT_CFG.sentence.a)} <span>${W.field('exit.topic', 'topic', 'a topic', 24)}</span> ${h(EXIT_CFG.sentence.b)} <span>${W.field('exit.adj', 'word', 'good, fun...', 14)}</span> ${h(EXIT_CFG.sentence.c)} <span>${W.field('exit.why', 'reason', 'a reason', 40)}</span>.</p></div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(8, 'Goodbye', `<p class="pr-huge">Thank you for your opinions!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: agree, disagree, one opinion sentence, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const fv = k => ((getS('fields', {}))[k] || '').trim();
  const exitTwo = () => [fv('exit.agree'), fv('exit.disagree')].filter(Boolean).length;
  const exitSentence = () => !!(fv('exit.topic') && fv('exit.adj') && fv('exit.why'));
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-bind^="exit."]').forEach(i=>{ i.readOnly = !!x.sent; });
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = exitTwo() < 2 ? 'Write one way to agree and one way to disagree.' : !exitSentence() ? 'Finish your opinion sentence.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. See you next class!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const score = `agree and disagree ${exitTwo()}/2 | sentence ${exitSentence() ? 'done' : 'not done'} | confidence ${x.conf}/5`;
    const sentence = `I think ${fv('exit.topic')} is ${fv('exit.adj')} because ${fv('exit.why')}.`;
    const note = x.note.trim() ? `Still hard: ${x.note.trim()}` : '';
    if(note) sendGranularRecord('Exit note', {score: note});
    markActivityComplete('exit', {score, answers: `${fv('exit.agree')} | ${fv('exit.disagree')} | ${sentence}`});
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
    if(allDone('lp', PROJECT_TALK.tasks)) markActivityComplete('s5', {score:`${rightCount('lp', PROJECT_TALK.tasks)}/${PROJECT_TALK.tasks.length}`});
    if(LessonSlides.answer('mi0').done) markActivityComplete('s5b', {score:`${rightCount('mi', [MODEL_IT.pick])}/1`});
    if(done.includes('s6')) markActivityComplete('s6', {completionStatus:'completed'});
    if(done.includes('s6b')) markActivityComplete('s6b', {completionStatus:'completed'});
    if(done.includes('s7')) markActivityComplete('s7', {completionStatus:'completed'});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s8', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  const opLine = () => { const p = getS('op', {}); return (p.topic && p.adj && p.why) ? `I think ${p.topic} is ${p.adj} because ${p.why}.` : ''; };
  function paintOp(slide){
    const box = slide.querySelector('.u9-plan'); if(!box) return;
    const p = getS('op', {});
    OPINION.frames.forEach(f=>{
      const el = box.querySelector(`[data-frame="${f.key}"]`);
      el.innerHTML = h(f.frame).replace('___', p[f.key] ? `<strong>${h(p[f.key])}</strong>` : '<em>___</em>');
    });
    box.querySelectorAll('[data-op]').forEach(b=> b.classList.toggle('sel', p[b.dataset.op] === b.dataset.val));
    const line = slide.querySelector('[data-opline]');
    if(line) line.textContent = opLine() || 'Choose one from each row.';
  }
  function paintStmt(slide){
    const show = slide.querySelector('[data-stmt-show]'); if(!show) return;
    const i = getS('stmt', 0);
    show.textContent = `"${CORNERS.statements[i]}"`;
    slide.querySelectorAll('[data-stmt]').forEach(b=>{ const on = +b.dataset.stmt === i; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
  }
  const talk = lines => speakItems(lines.map(l=>({text:l.text, opts:VOICE[l.who]})));
  function click(t, slide, deck){
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.talk !== undefined){ talk(PROJECT_TALK.lines); return true; }
    if(d.chain !== undefined){ talk(CHAIN.model); return true; }
    if(d.tm){ talk(d.tm === 'agree' ? TREND_MODEL_AGREE : TREND_MODEL_DISAGREE); return true; }
    if(d.stmt !== undefined){ setS('stmt', +d.stmt); paintStmt(slide); speak(CORNERS.statements[+d.stmt]); return true; }
    if(d.op !== undefined){
      const p = getS('op', {}); p[d.op] = d.val; setS('op', p); paintOp(slide);
      const l = opLine(); speak(l || d.val); return true;
    }
    if(d.opsay !== undefined){ const l = opLine(); if(l) speak(l); return true; }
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
    paintStmt(sl);
    paintOp(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u9', label:'Unit 9 slides', parts:PARTS, refreshPart:5, build, check, click, input, draw,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's8' ? s.title === 'Check yourself' : key === 's5b' ? s.title === 'Model It: AVOID or DO THIS?' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
