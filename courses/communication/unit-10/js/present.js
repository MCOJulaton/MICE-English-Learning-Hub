/* ===================== UNIT 10 SLIDES =====================
   What Makes a Good Home? The lesson itself. The projector, phones and iPads show
   these same slides (engine: js/lesson-slides.js). Content comes from data.js. check() below turns
   what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Words','Because','Listen','Design','Studio','Present'];

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const quizPics = (prefix, items, cls) => `<div class="pr-quiz u10-picquiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p class="u10-qpic">${photo(q.pic)}</p>${q.stem ? `<p class="u10-stem">${h(q.stem)}</p>` : ''}${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const bubbles = (lines, labels) => `<div class="u10-chat">${lines.map(l=>`<button type="button" class="u10-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels[l.who])}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;
  const hi = (id, size) => homeIcon(id, size || 56);

  /* ----- Small pictures drawn here (no image files needed) ----- */
  const ICON = {
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    bridge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 40Q32 4 60 40" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 44h56M16 44V30M32 44V20M48 44V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M52 32H14M28 16 12 32l16 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8.5 17.5 19 2.7-13.8 13.4 3.3 19L32 48.7 15 57.6l3.3-19L4.5 25.2l19-2.7z" fill="currentColor"/></svg>',
    wish: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" fill="currentColor"/><path d="M50 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 32 32 8l26 24h-8v22H14V32z" fill="currentColor"/><rect x="26" y="36" width="12" height="18" fill="#fff"/></svg>',
    coin: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="currentColor"/><circle cx="32" cy="32" r="18" fill="none" stroke="#fff" stroke-width="4"/><path d="M32 20v24M26 26h9a4 4 0 0 1 0 8h-8a4 4 0 0 0 0 8h9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>'
  };
  const coinSvg = on => `<span class="u10-coin ${on ? 'on' : 'off'}">${ICON.coin}</span>`;

  /* ----- The coin game ----- */
  const freshHome = () => ({bedrooms:1, bathrooms:1, kitchen:'small', near:false, livingroom:false, study:false, balcony:false, garden:false, pool:false});
  const allHomes = () => getS('hb', {});
  const homeOf = id => Object.assign(freshHome(), allHomes()[id] || {});
  const saveHome = (id, hm) => { const a = allHomes(); a[id] = hm; setS('hb', a); };
  const homeCost = hm => {
    let c = Math.max(0, hm.bedrooms - 1) + Math.max(0, hm.bathrooms - 1) + (hm.kitchen === 'big' ? KITCHEN_BIG_COST : 0);
    BUILD_ROWS.forEach(r=>{ if(r.type === 'toggle' && hm[r.id]) c += r.cost; });
    return c;
  };
  const thereLines = hm => {
    const out = [];
    out.push(hm.bedrooms === 1 ? 'There is one bedroom.' : `There are ${NUMBER_WORDS[hm.bedrooms]} bedrooms.`);
    out.push(hm.bathrooms === 1 ? 'There is one bathroom.' : `There are ${NUMBER_WORDS[hm.bathrooms]} bathrooms.`);
    out.push(`There is a ${hm.kitchen} kitchen.`);
    BUILD_ROWS.filter(r=> r.type === 'toggle' && r.id !== 'near' && hm[r.id]).forEach(r=> out.push(`There is a ${r.label.toLowerCase()}.`));
    if(hm.near) out.push('It is near my university.');
    return out;
  };
  const currentClient = () => CLIENTS[getS('cl', 'mina')] || CLIENTS.mina;
  const reasonsOk = c => getS('rs', {});
  const reasonKey = (c, n) => `${c.id}.${n.id}`;
  const clientSolved = c => {
    const hm = homeOf('cl_' + c.id), rs = getS('rs', {});
    return homeCost(hm) <= c.coins && c.needs.every(n => n.test(hm) && rs[reasonKey(c, n)] === 'ok');
  };

  function buildHTML(id){
    const rows = BUILD_ROWS.map(r=>{
      let opts;
      if(r.type === 'count') opts = r.opts.map(v=>`<button type="button" data-bset="${r.id}" data-v="${v}">${v}</button>`).join('');
      else if(r.type === 'kitchen') opts = `<button type="button" data-bset="kitchen" data-v="small">Small <small>free</small></button><button type="button" data-bset="kitchen" data-v="big">Big <small>${KITCHEN_BIG_COST}</small></button>`;
      else opts = `<button type="button" data-bset="${r.id}" data-v="no">No</button><button type="button" data-bset="${r.id}" data-v="yes">Yes <small>${r.cost}</small></button>`;
      return `<div class="row"><span class="ic">${hi(r.icon, 40)}</span><b>${h(r.label)}</b><div class="opts">${opts}</div></div>`;
    }).join('');
    return `<div class="u10-build" data-build="${id}"><div class="u10-coinbar" data-coinbar></div><div class="u10-brows">${rows}</div></div>`;
  }
  function paintBuild(slide){
    const box = slide.querySelector('[data-build]'); if(!box) return;
    const bid = box.dataset.build === 'cl' ? 'cl_' + currentClient().id : 'my';
    const budget = box.dataset.build === 'cl' ? currentClient().coins : BUDGET_OWN;
    const hm = homeOf(bid), cost = homeCost(hm), left = budget - cost;
    box.querySelectorAll('[data-bset]').forEach(b=>{
      const k = b.dataset.bset, v = b.dataset.v, row = BUILD_ROWS.find(r=>r.id === k);
      const on = row.type === 'count' ? hm[k] === +v : row.type === 'kitchen' ? hm.kitchen === v : (v === 'yes') === !!hm[k];
      b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on);
    });
    const bar = box.querySelector('[data-coinbar]');
    bar.className = 'u10-coinbar' + (left < 0 ? ' over' : '');
    bar.innerHTML = `<span class="coins">${Array.from({length: Math.max(budget, cost)}, (_, i)=> coinSvg(i < left)).join('')}</span><b>${left < 0 ? 'Too many coins!' : `${left} coin${left === 1 ? '' : 's'} left`}</b>`;
    /* side panels */
    const side = slide.querySelector('[data-bside]'); if(!side) return;
    if(box.dataset.build === 'cl'){
      const c = currentClient(), rs = getS('rs', {});
      slide.querySelectorAll('[data-cl]').forEach(b=>{ const on = b.dataset.cl === c.id; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.classList.toggle('done', clientSolved(CLIENTS[b.dataset.cl])); });
      side.innerHTML = `<div class="u10-client" style="--c:${c.color}"><button type="button" class="who" data-clhear><i>${h(c.initial)}</i><b>${h(c.name)}</b><span>${icon('play',{size:22})} Hear</span></button><p class="lines">${c.lines.map(l=>h(l)).join(' ')}</p></div>
        <ul class="u10-needs">${c.needs.map(n=>{
          const met = n.test(hm), ok = rs[reasonKey(c, n)] === 'ok';
          return `<li class="${met ? 'met' : ''}"><span class="nb">${met ? '✓' : ''}</span><span class="ic">${hi(n.icon, 30)}</span><span class="nt">${h(n.label)}</span>${met ? `<span class="why">${ok ? `<button type="button" class="okline" data-clsay="${h(n.id)}">${h(clientSentence(c, n))}</button>` : [n.reason, n.wrong].sort().map(r=>`<button type="button" data-clreason="${h(n.id)}" data-r="${h(r)}">because ${h(r)}</button>`).join('')}</span>` : ''}</li>`;
        }).join('')}</ul>
        <p class="u10-result ${clientSolved(c) ? 'good' : ''}">${clientSolved(c) ? `${h(c.name)} ${c.id === 'ploy' ? 'are' : 'is'} happy!` : left < 0 ? 'Use fewer coins.' : 'Meet every need. Choose a reason for each.'}</p>`;
    } else {
      const lines = thereLines(hm);
      side.innerHTML = `<p class="u10-sumh">My home</p><ul class="u10-sum">${lines.map(l=>`<li><button type="button" data-say="${h(l)}">${h(l)}</button></li>`).join('')}</ul>
        <div class="pr-row"><button type="button" class="pr-btn ghost" data-homesay>${icon('play',{size:22})} Hear my home</button></div>
        <p class="u10-result ${left < 0 ? '' : 'good'}">${left < 0 ? 'Use fewer coins.' : 'Your home is ready.'}</p>`;
    }
  }

  /* ----- Furnish the House ----- */
  const THING_ORDER = ['plate','sofa','bed','tree','shower','tv','stove','plant','wardrobe','glass','flower','toilet','fridge','railing'];
  const furnState = () => getS('furn', {sel:null, placed:{}});
  function paintFurn(slide){
    const box = slide.querySelector('[data-furn]'); if(!box) return;
    const st = furnState(), n = Object.keys(st.placed).length;
    box.querySelectorAll('[data-fthing]').forEach(b=>{ const t = b.dataset.fthing; b.classList.toggle('placed', !!st.placed[t]); b.classList.toggle('sel', st.sel === t); b.disabled = !!st.placed[t]; });
    box.querySelectorAll('[data-froom]').forEach(b=>{ const r = b.dataset.froom; b.querySelector('[data-fslots]').innerHTML = Object.keys(st.placed).filter(t=>st.placed[t] === r).map(t=>hi(t, 40)).join(''); b.classList.toggle('ready', !!st.sel); });
    const msg = box.querySelector('[data-fmsg]');
    msg.textContent = n === 14 ? 'The house is ready! Say all the sentences with a partner.' : st.sel ? `Where does the ${THING_WORDS[st.sel]} go? Tap a room.` : `Things in rooms: ${n} of 14`;
    msg.classList.toggle('good', n === 14);
  }

  /* ----- My perfect home: the talk ----- */
  const talkState = () => Object.assign({feat:[], wants:{}}, getS('talk', {}));
  const talkLines = () => {
    const t = talkState(), hm = homeOf('my'), out = [...TALK_OPEN, ...thereLines(hm)];
    t.feat.forEach(f => out.push(featureSay(f)));
    WANTS.filter(w => t.wants[w.id]).forEach(w => out.push(wantSentence(w, t.wants[w.id])));
    out.push(TALK_CLOSE);
    return out;
  };
  const talkOk = () => { const t = talkState(); return t.feat.length >= 2 && Object.keys(t.wants).length >= 2; };
  function paintTalk(slide){
    const box = slide.querySelector('[data-talkpick]');
    if(box){
      const t = talkState(), hm = homeOf('my'); let avail = WANTS.filter(w => w.test(hm)); if(avail.length < 2) avail = WANTS;
      box.querySelectorAll('[data-tfeat]').forEach(b=>{ const on = t.feat.includes(b.dataset.tfeat); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
      const wl = box.querySelector('[data-twants]');
      wl.innerHTML = avail.length ? avail.map(w=>`<div class="row"><span class="ic">${hi(w.icon, 36)}</span><b>${h(w.label)}</b><div class="opts">${w.reasons.map(r=>`<button type="button" data-twant="${w.id}" data-r="${h(r)}" class="${t.wants[w.id] === r ? 'sel' : ''}">${h(r)}</button>`).join('')}</div></div>`).join('') : `<p class="pr-note">You have no extras yet. Go back to "Design your home" and add things.</p>`;
      const feats = t.feat.length, wants = Object.keys(t.wants).length;
      slide.querySelector('[data-tmsg]').textContent = feats < 2 ? 'Choose 2 or 3 features.' : wants < 2 ? 'Choose 2 wants and a reason for each.' : 'Your talk is ready. Go to the next slide.';
    }
    const list = slide.querySelector('[data-talklist]');
    if(list) list.innerHTML = talkLines().map((l,i)=>`<li><button type="button" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button></li>`).join('');
  }

  /* ----- Exit ticket: two questions, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const exitAnswered = () => EXIT_CFG.questions.filter((q,i)=> LessonSlides.answer('ex' + i).v !== undefined).length;
  const exitRight = () => EXIT_CFG.questions.filter((q,i)=>{ const a = LessonSlides.answer('ex' + i); return a.done && a.v === q.correct; }).length;
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.classList.toggle('shown', !!x.sent);
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = exitAnswered() < 2 ? 'Answer both questions.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. Enjoy your home!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const all = getS('ans', {});
    EXIT_CFG.questions.forEach((q,i)=>{ all['ex'+i] = Object.assign({}, all['ex'+i], {done:true}); });
    setS('ans', all);
    const score = `questions ${exitRight()}/2 | confidence ${x.conf}/5`;
    if(x.note.trim()) sendGranularRecord('Exit note', {score: `Still hard: ${x.note.trim()}`});
    markActivityComplete('exit', {score, answers: EXIT_CFG.questions.map((q,i)=> q.options[LessonSlides.answer('ex' + i).v] || '').join(' | ')});
    deck.paint();
  }

  function build(add, W){
    /* ===== Start and Engage ===== */
    add(0, 'What Makes a Good Home?', `<div class="pr-hero">${photo('cover')}<p class="pr-big">Unit 10: Be a home designer</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});
    add(1, 'Which home do you like?', `<div class="u10-homes">${HOMES.map(x=>`<button type="button" class="u10-home" data-say="${h(x.say)}">${photo(x.pic)}<b>${h(x.name)}</b></button>`).join('')}</div><p class="pr-note">Tap a home. Hear the sentence. Say it. Then tell a partner which home you like.</p>`, {tight:true, cls:'homes'});
    add(1, 'Guess My Home', `<div class="g-two">${Games.peek('gh', GUESS_CARDS, 'your secret home')}<div class="g-say">${W.list(GUESS.steps)}${chips(GUESS.ask)}${chips(GUESS.answer)}</div></div><div class="pr-row">${W.done('s1','We played Guess My Home')}</div>`, {tight:true, cls:'wish'});

    /* ===== Words: rooms ===== */
    add(2, 'Seven rooms', `<div class="u10-rooms">${ROOMS.map(r=>`<button type="button" class="u10-patcard" data-say="${h(r.say)}">${photo(r.id)}<b>${h(r.word)}</b><span>${h(r.say)}</span></button>`).join('')}</div><p class="pr-note">Tap a card. Hear the sentence. Say it.</p>`, {tight:true, cls:'rooms'});
    add(2, 'Furnish the House', `<div class="u10-furn" data-furn><div class="u10-fgrid">${ROOMS.map(r=>`<button type="button" class="u10-froom" data-froom="${r.id}"><span class="ph">${photo(r.id)}</span><b>${h(r.word)}</b><span class="slots" data-fslots></span></button>`).join('')}</div><div class="u10-ftray">${THING_ORDER.map(t=>`<button type="button" class="u10-fthing" data-fthing="${t}">${hi(t, 54)}<b>${h(THING_WORDS[t])}</b></button>`).join('')}</div><p class="u10-fmsg" data-fmsg></p></div>${W.list(FURNISH_STEPS)}`, {tight:true, cls:'furn'});
    add(2, 'What room is it?', quizPics('rq', ROOM_QUIZ.map(q=>({pic:q.pic, options:q.options, correct:q.correct})), 'four') + W.reveal(), {tight:true});
    add(2, 'There is, There are, It has', `<div class="u10-pat four">${THERE_CARDS.map(p=>`<button type="button" class="u10-patcard" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.frame)}</b><span>${h(p.say)}</span></button>`).join('')}</div><p class="pr-note">One thing: <b>There is a</b>. More than one: <b>There are two</b>. A feature: <b>It has</b> or <b>It is</b>.</p>`, {tight:true, cls:'pat'});
    add(2, 'How many?', `<div class="pr-quiz four u10-count">${COUNT_QUIZ.map((q,n)=>`<div data-q="cq${n}"><p class="u10-cicons">${Array.from({length:q.n}, ()=>hi(q.icon, 64)).join('')}</p><p class="u10-cq">${h(COUNT_Q)}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>${W.reveal()}<div class="pr-row">${W.done('s2','We practiced rooms')}</div>`, {tight:true, cls:'count'});

    /* ===== Words: home words ===== */
    add(2, 'Home words', `<div class="u10-feat">${FEATURE_PAIRS.map(p=>`<div class="pair">${[p.a, p.b].map(x=>`<button type="button" data-say="${h(featureSay(x.word))}">${photo(x.pic)}<b>${h(x.word)}</b></button>`).join('')}</div>`).join('')}${FEATURE_SINGLES.map(w=>`<button type="button" class="single" data-say="${h(featureSay(w))}"><i>${hi(w, 96)}</i><b>${h(w)}</b></button>`).join('')}</div><p class="pr-note">Tap a card. Hear the sentence. Say it.</p>`, {tight:true, cls:'feat'});
    add(2, 'Match the Home', `<div class="pr-quiz u10-match">${MATCH_QUIZ.map((q,n)=>`<div data-q="mq${n}"><p><button type="button" class="pr-chip" data-say="${h(q.say)}">${icon('play',{size:22})} Hear it</button></p><div class="pics">${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${photo(o)}</button>`).join('')}</div></div>`).join('')}</div>${W.reveal()}<div class="pr-row">${W.done('s3','We matched the homes')}</div>`, {tight:true, cls:'match'});

    /* ===== Because ===== */
    add(3, 'Because Bridge', `<div class="u10-pat four">${BECAUSE.map(p=>{ const i = p.say.indexOf(' because '); return `<button type="button" class="u10-patcard" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.say.slice(0, i))}</b><span>${h(p.say.slice(i + 1))}</span></button>`; }).join('')}</div>${W.list(BECAUSE_STEPS)}`, {tight:true, cls:'pat'});
    add(3, 'Why?', quizPics('wq', WHY_QUIZ.map(q=>({pic:q.pic, options:q.options, correct:q.correct, stem:q.stem})), 'four u10-why') + W.reveal(), {tight:true});
    add(3, 'Reason Roulette', `<div class="g-two">${Games.deck('rr', ROULETTE)}<div class="g-say"><p>Flip a card. Say your sentence with your own reason.</p><div class="u10-pills">${['it is beautiful', 'it is relaxing', 'it is comfortable', 'it is fun', 'I like cooking', 'I study a lot'].map(r=>`<span>because ${h(r)}</span>`).join('')}</div></div></div><div class="pr-row">${W.done('s4','We played Reason Roulette')}</div>`, {tight:true, cls:'wish'});

    /* ===== Listen ===== */
    add(4, APARTMENT_TALK.title, `<div class="pr-hero small">${photo('apartment')}</div>${play('data-talk="1"', 'Listen')}<p class="pr-big">Listen. Then answer four questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'book'});
    add(4, 'Apartment A or B?', quizGrid('ap', APARTMENT_TALK.tasks, q=>q.q, 'four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(4, 'Model It: AVOID or DO THIS?', `<div class="u10-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, MODEL_LABELS)}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, MODEL_LABELS)}</div></div><div class="u10-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s6b','I can hear the difference')}</div>`, {tight:true, cls:'mi'});

    /* ===== Design: the coin game ===== */
    add(5, 'Home Designer', `<div class="u10-costs">${COST_CHIPS.map(c=>`<div class="c"><span class="ic">${hi(c.icon, 44)}</span><b>${h(c.label)}</b><span class="n">${Array.from({length:c.cost}, ()=>coinSvg(true)).join('')}</span></div>`).join('')}</div>${W.list(DESIGN_RULES)}`, {tight:true, cls:'costs'});
    add(5, 'Help a client', `<div class="u10-cltabs">${CLIENT_ORDER.map(id=>`<button type="button" data-cl="${id}" style="--c:${CLIENTS[id].color}"><i>${h(CLIENTS[id].initial)}</i><b>${h(CLIENTS[id].name)}</b><span>${CLIENTS[id].coins} coins</span></button>`).join('')}</div><div class="u10-bld2">${buildHTML('cl')}<div class="u10-bside" data-bside></div></div>`, {tight:true, cls:'build'});
    add(5, 'Design your home', `<div class="u10-bld2">${buildHTML('my')}<div class="u10-bside" data-bside></div></div><div class="pr-row">${W.done('s7','My home is ready')}</div>`, {tight:true, cls:'build'});

    /* ===== Studio: Home Design Studio ===== */
    add(6, 'Home Design Studio', `<div class="pr-hero small">${photo('map')}</div><p class="pr-big">${h(STUDIO.mission)}</p><div class="u10-qs">${STUDIO.cards.map((q,i)=>`<button type="button" data-say="${h(q.say || q.q)}"><i>${i+1}</i><b>${h(q.q)}</b><span>${h(q.frame)}</span></button>`).join('')}</div>`, {tight:true, cls:'mission'});
    add(6, 'Watch one talk', `${bubbles(STUDIO.demo, STUDIO.demoLabels)}<p class="pr-note">Your teacher shows one talk. Then you try.</p>`, {tight:true, cls:'chat long'});
    add(6, 'How the Studio works', `${W.list(STUDIO.steps)}${chips(STUDIO.help)}`, {tight:true, cls:'flow'});
    add(6, 'Safety Net', `<div class="u10-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.ex || s.say)}"><i>${ICON[s.ic]}</i><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(6, 'Your client card', `<div class="g-two">${Games.peek('cs', CLIENT_SLIPS, 'your client card')}<div class="g-say"><p>Client: hold the card. Do not show it. Tell your designer what you want and why.</p><p class="pr-note">Cost: bedroom 1, bathroom 1, big kitchen 2, near university 2, living room 1, study room 1, balcony 1, garden 2, pool 3.</p>${chips(['What do you want?', 'Can you say that again, please?', 'Yes, that is right!'])}</div></div>`, {tight:true, cls:'wish'});
    add(6, 'Design Studio: go!', `${Games.rounds('ds', STUDIO_ROUNDS, STUDIO_SECS)}<div class="pr-row">${W.done('s9','I finished the Design Studio')}</div>`, {tight:true, cls:'sn2'});

    /* ===== Present ===== */
    add(7, 'My Perfect Home: choose', `<div class="u10-tpick" data-talkpick><div class="col"><p class="pr-label">1. Choose 2 or 3 features</p><div class="opts feats">${FEATURE_CHOICES.map(f=>`<button type="button" data-tfeat="${f}" aria-pressed="false">${h(f)}</button>`).join('')}</div></div><div class="col"><p class="pr-label">2. Choose 2 wants and a reason</p><div class="wants" data-twants></div></div></div><p class="pr-note" data-tmsg></p>`, {tight:true, cls:'tpickslide'});
    add(7, 'My Perfect Home: your talk', `<div class="u10-tlk"><ol class="u10-talklist" data-talklist></ol><div class="side"><div class="pr-row"><button type="button" class="pr-btn" data-talksay>${icon('play',{size:22})} Hear my talk</button></div>${W.list(SPEAK_STEPS)}<div class="pr-row">${W.done('s10','I said my perfect home')}</div></div></div>`, {tight:true, cls:'talk'});
    add(7, 'Peer Feedback: 1 Star and 1 Wish', `${W.list(FEEDBACK.steps)}<div class="u10-fb"><div class="star"><span>${ICON.star}</span><h3>1 Star</h3>${FEEDBACK.star.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="wish"><span>${ICON.wish}</span><h3>1 Wish</h3>${FEEDBACK.wish.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div><div class="pr-row">${W.done('s10b','We gave feedback')}</div>`, {tight:true, cls:'fb'});
    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(7, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">Choose the best answer.</p>${quizGrid('ex', EXIT_CFG.questions, q=>q.q, 'u10-exq')}</div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Goodbye', `<p class="pr-huge">Home sweet home!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  function check(){
    const done = getS('done', []);
    if(done.includes('s1')) markActivityComplete('s1', {completionStatus:'reached'});
    if(done.includes('s2') && Object.keys(furnState().placed).length === 14 && allDone('rq', ROOM_QUIZ) && allDone('cq', COUNT_QUIZ)) markActivityComplete('s2', {score:`Rooms ${rightCount('rq', ROOM_QUIZ)}/${ROOM_QUIZ.length} | How many ${rightCount('cq', COUNT_QUIZ)}/${COUNT_QUIZ.length}`});
    if(done.includes('s3') && allDone('mq', MATCH_QUIZ)) markActivityComplete('s3', {score:`${rightCount('mq', MATCH_QUIZ)}/${MATCH_QUIZ.length}`});
    if(done.includes('s4') && allDone('wq', WHY_QUIZ)) markActivityComplete('s4', {score:`Why ${rightCount('wq', WHY_QUIZ)}/${WHY_QUIZ.length}`});
    if(allDone('ap', APARTMENT_TALK.tasks)) markActivityComplete('s6', {score:`${rightCount('ap', APARTMENT_TALK.tasks)}/${APARTMENT_TALK.tasks.length}`});
    if(done.includes('s6b')) markActivityComplete('s6b', {completionStatus:'completed'});
    const solved = CLIENT_ORDER.filter(id => clientSolved(CLIENTS[id]));
    if(solved.includes('mina')) markActivityComplete('s5', {score:`Clients helped ${solved.length}/${CLIENT_ORDER.length}`});
    if(done.includes('s7') && homeCost(homeOf('my')) <= BUDGET_OWN) markActivityComplete('s7', {score:`${homeCost(homeOf('my'))}/${BUDGET_OWN} coins`});
    if(done.includes('s9')) markActivityComplete('s9', {completionStatus:'completed'});
    if(done.includes('s10') && talkOk()) markActivityComplete('s10', {score:`${talkState().feat.length} features | ${Object.keys(talkState().wants).length} wants`, answers: talkLines().join(' ')});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s11', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  function click(t, slide, deck){
    if(Games.click(t, slide, deck)) return true;
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.talk !== undefined){ speakItems(APARTMENT_TALK.lines.map(l=>({text:l.text, opts:VOICE[l.who]}))); return true; }
    if(d.fthing !== undefined){ const st = furnState(); st.sel = st.sel === d.fthing ? null : d.fthing; setS('furn', st); paintFurn(slide); return true; }
    if(d.froom !== undefined){
      const st = furnState(); if(!st.sel) return true;
      if(THINGS_BY_ROOM[d.froom].includes(st.sel)){ const thing = st.sel; st.placed[thing] = d.froom; st.sel = null; setS('furn', st); paintFurn(slide); speak(furnishSentence(thing, d.froom)); }
      else { t.classList.add('no'); setTimeout(()=> t.classList.remove('no'), 600); }
      return true;
    }
    if(d.bset !== undefined){
      const box = t.closest('[data-build]'), bid = box.dataset.build === 'cl' ? 'cl_' + currentClient().id : 'my', hm = homeOf(bid), row = BUILD_ROWS.find(r=>r.id === d.bset);
      if(row.type === 'count') hm[d.bset] = +d.v; else if(row.type === 'kitchen') hm.kitchen = d.v; else hm[d.bset] = d.v === 'yes';
      saveHome(bid, hm); paintBuild(slide); return true;
    }
    if(d.cl !== undefined){ setS('cl', d.cl); paintBuild(slide); return true; }
    if(d.clhear !== undefined){ speakItems(currentClient().lines.map(text=>({text, opts:VOICE.A}))); return true; }
    if(d.clreason !== undefined){
      const c = currentClient(), n = c.needs.find(x=>x.id === d.clreason);
      if(d.r === n.reason){ const rs = getS('rs', {}); rs[reasonKey(c, n)] = 'ok'; setS('rs', rs); paintBuild(slide); speak(clientSentence(c, n)); }
      else { t.classList.add('no'); setTimeout(()=> t.classList.remove('no'), 600); }
      return true;
    }
    if(d.clsay !== undefined){ const c = currentClient(), n = c.needs.find(x=>x.id === d.clsay); speak(clientSentence(c, n)); return true; }
    if(d.homesay !== undefined){ speakItems(thereLines(homeOf('my')).map(text=>({text}))); return true; }
    if(d.tfeat !== undefined){
      const x = talkState(), i = x.feat.indexOf(d.tfeat);
      if(i >= 0) x.feat.splice(i, 1); else if(x.feat.length < 3) x.feat.push(d.tfeat); else return true;
      setS('talk', x); paintTalk(slide); if(i < 0) speak(featureSay(d.tfeat)); return true;
    }
    if(d.twant !== undefined){
      const x = talkState(), w = WANTS.find(v=>v.id === d.twant);
      if(x.wants[w.id] === d.r) delete x.wants[w.id];
      else { if(!x.wants[w.id] && Object.keys(x.wants).length >= 2) return true; x.wants[w.id] = d.r; }
      setS('talk', x); paintTalk(slide); if(x.wants[w.id]) speak(wantSentence(w, d.r)); return true;
    }
    if(d.talksay !== undefined){ speakItems(talkLines().map(text=>({text}))); return true; }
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
    paintFurn(sl);
    paintBuild(sl);
    paintTalk(sl);
    Games.paint(sl);
    exitPaint(sl);
  }

  const SECTION_TITLE = {s1:'Which home do you like?', s2:'Seven rooms', s3:'Home words', s4:'Because Bridge', s6:'Finding a New Apartment', s6b:'Model It: AVOID or DO THIS?', s5:'Help a client', s7:'Design your home', s9:'Home Design Studio', s10:'My Perfect Home: choose', s11:'Check yourself', exit:'Exit ticket'};
  window.Deck = LessonSlides.create({
    key:'efc_u10', label:'Unit 10 slides', parts:PARTS, refreshPart:4, build, check, click, input, draw, stop: Games.stop,
    sectionSlide: (key, s) => SECTION_TITLE[key] === s.title,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
