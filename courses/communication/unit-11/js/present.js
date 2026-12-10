/* ===================== UNIT 11 SLIDES =====================
   Design a Home, the group project. The projector, phones and iPads show these same slides
   (engine: js/lesson-slides.js). Content comes from data.js. check() below turns what a
   checked-in student does into the progress records (app.js sends them). The group's home,
   floor plan and script are also kept on this device for the day, so a reload does not lose them. */
(function(){
  'use strict';
  const PARTS = ['Start','Engage','Words','Places','Meeting','Our Home','Listen','Expo'];

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label, cls) => `<button type="button" class="${cls || 'pr-chip'}" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const bubbles = (lines, labels) => `<div class="u11-chat">${lines.map(l=>`<button type="button" class="u11-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${h(labels[l.who])}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;
  const pic = (id, size) => u11Icon(id, size || 56);

  const ICON = {
    wave: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 34V16a4 4 0 0 1 8 0v12-18a4 4 0 0 1 8 0v18-14a4 4 0 0 1 8 0v18-8a4 4 0 0 1 8 0v16c0 12-8 20-18 20-8 0-12-4-18-14l-6-10c2-4 7-4 10 0z" fill="currentColor"/></svg>',
    ask: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-12 10v-10H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="currentColor"/><text x="28" y="35" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Oswald,Arial,sans-serif">?</text></svg>',
    bridge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 40Q32 4 60 40" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 44h56M16 44V30M32 44V20M48 44V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8.5 17.5 19 2.7-13.8 13.4 3.3 19L32 48.7 15 57.6l3.3-19L4.5 25.2l19-2.7z" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M52 32H14M28 16 12 32l16 16" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    again: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M50 32a18 18 0 1 1-6-13" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M46 6v16H30" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    thanks: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 41 8 32 8 22a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 10-6 19-24 32z" fill="currentColor"/></svg>',
    wish: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" fill="currentColor"/><path d="M50 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="currentColor"/></svg>',
    coin: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="currentColor"/><circle cx="32" cy="32" r="18" fill="none" stroke="#fff" stroke-width="4"/><path d="M32 20v24M26 26h9a4 4 0 0 1 0 8h-8a4 4 0 0 0 0 8h9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>'
  };
  const coinSvg = on => `<span class="u11-coin ${on ? 'on' : 'off'}">${ICON.coin}</span>`;
  const shake = el => { el.classList.add('no'); setTimeout(()=> el.classList.remove('no'), 600); };

  /* ----- The group's work, kept on this device for today ----- */
  const GKEY = 'efc_u11_group';
  const readG = () => { try{ const x = JSON.parse(localStorage.getItem(GKEY)); if(x && x.date === todayStr()) return x.data; }catch(e){} return {}; };
  let group = null;
  const gget = (k, def) => { if(!group) group = readG(); return group[k] === undefined ? def : group[k]; };
  const gset = (k, v) => { if(!group) group = readG(); group[k] = v; try{ localStorage.setItem(GKEY, JSON.stringify({date: todayStr(), data: group})); }catch(e){} };

  /* ----- The group home ----- */
  const freshHome = () => ({bedrooms:1, bathrooms:1, bigKitchen:false, near:false, livingroom:false, study:false, balcony:false, garden:false, pool:false});
  const theHome = () => Object.assign(freshHome(), gget('home', {}));
  const homeCost = hm => IDEAS.reduce((c, it)=> c + (typeof hm[it.key] === 'number' ? (hm[it.key] - 1) : (hm[it.key] ? 1 : 0)) * it.cost, 0);
  const owned = (hm, it) => typeof hm[it.key] === 'number' ? hm[it.key] - 1 : (hm[it.key] ? 1 : 0);
  const size = () => gget('size', 3);
  const boughtCount = () => IDEAS.reduce((n, it)=> n + owned(theHome(), it), 0);

  /* ----- Style vote ----- */
  function paintVote(slide){
    const box = slide.querySelector('[data-vote]'); if(!box) return;
    const v = gget('votes', {});
    box.querySelectorAll('[data-vt]').forEach(b=>{ const [id, side] = b.dataset.vt.split('.'); const n = (v[id] || {})[side] || 0; b.querySelector('.n').textContent = n; b.classList.toggle('sel', n > 0 && n >= ((v[id] || {})[side === 'a' ? 'b' : 'a'] || 0)); });
  }

  /* ----- Pen and book ----- */
  function paintAction(slide){
    const box = slide.querySelector('[data-act]'); if(!box) return;
    const i = +box.dataset.i, shown = box.dataset.pic === '1';
    const a = ACTIONS[i];
    box.querySelector('[data-actn]').textContent = i < 0 ? 'Take your pen, your book and your phone.' : `Action ${i + 1} of ${ACTIONS.length}`;
    box.querySelector('[data-actt]').textContent = i < 0 ? 'Listen and do it.' : a.say;
    box.querySelector('[data-actp]').innerHTML = i >= 0 && shown ? prepDiagram(a.prep) : '';
  }

  /* ----- Mystery Place ----- */
  function mapHtml(){
    const tile = id => { const p = PLACES.find(x=>x.id === id); return `<button type="button" class="h11-place" data-place="${id}"><span>${placeIcon(id, 70)}</span><b>${h(p.word)}</b></button>`; };
    return `<div class="u11-map"><div class="row">${MAP_TOP.map(tile).join('')}</div><div class="road">Main Street</div><div class="row">${MAP_BOTTOM.map(tile).join('')}</div></div>`;
  }
  const mystState = () => Object.assign({i:0, got:[]}, getS('myst', {}));
  function paintMystery(slide){
    const box = slide.querySelector('[data-myst]'); if(!box) return;
    const st = mystState(), q = MYSTERY[st.i], solved = st.got.includes(st.i);
    box.querySelector('[data-mn]').textContent = `Clue ${st.i + 1} of ${MYSTERY.length} · Found: ${st.got.length}`;
    box.querySelector('[data-mq]').textContent = q.say;
    box.querySelectorAll('[data-place]').forEach(b=> b.classList.toggle('right', solved && b.dataset.place === q.id));
    const msg = box.querySelector('[data-mm]');
    msg.textContent = solved ? `Yes! ${placeSay(PLACES.find(p=>p.id === q.id))}` : 'Tap the place on the map.';
    msg.classList.toggle('good', solved);
  }

  /* ----- Idea Dice ----- */
  function paintDice(slide){
    const box = slide.querySelector('[data-dice]'); if(!box) return;
    const i = +box.dataset.i, d = +box.dataset.d, shown = box.dataset.show === '1';
    const idea = box.querySelector('[data-die1]'), todo = box.querySelector('[data-die2]'), model = box.querySelector('[data-model]');
    idea.innerHTML = i < 0 ? '<b class="q">?</b><span>The idea</span>' : `${pic(DICE_IDEAS[i].icon, 110)}<span>${h(DICE_IDEAS[i].say)}</span>`;
    todo.innerHTML = d < 0 ? '<b class="q">?</b><span>What you do</span>' : `<b class="do ${DICE_DO[d].id}">${h(DICE_DO[d].head)}</b><span>${h(DICE_DO[d].text)}</span>`;
    model.innerHTML = i >= 0 && shown ? say(DICE_IDEAS[i][DICE_DO[d].id]) : '';
  }

  /* ----- Design Meeting ----- */
  const meet = () => Object.assign({turn:0, sel:null, reason:null, yes:0, no:0, note:''}, gget('meet', {}));
  function paintMeet(slide){
    const box = slide.querySelector('[data-meet]'); if(!box) return;
    const m = meet(), hm = theHome(), cost = homeCost(hm), left = BUDGET_GROUP - cost, n = size();
    box.querySelector('[data-bar]').innerHTML = `<span class="coins">${Array.from({length:BUDGET_GROUP}, (_, i)=> coinSvg(i < left)).join('')}</span><b>${left} coin${left === 1 ? '' : 's'} left</b>`;
    box.querySelector('[data-turn]').innerHTML = `<b>Student ${(m.turn % n) + 1}</b> chooses one idea.`;
    box.querySelectorAll('[data-idea]').forEach(b=>{
      const it = IDEAS.find(x=>x.id === b.dataset.idea), has = owned(hm, it);
      const full = typeof hm[it.key] === 'number' ? hm[it.key] >= it.max : has > 0;
      b.classList.toggle('sel', m.sel === it.id);
      b.classList.toggle('owned', has > 0);
      b.disabled = full || it.cost > left;
      b.querySelector('.tag').textContent = has > 0 ? (typeof hm[it.key] === 'number' ? `✓ +${has}` : '✓') : (it.cost > left ? 'Not enough' : '');
    });
    const side = box.querySelector('[data-side]');
    const it = IDEAS.find(x=>x.id === m.sel);
    let html;
    if(!it) html = `<p class="h11-hint">${m.note || 'Tap an idea.'}</p>`;
    else {
      const sentence = m.reason === null ? '' : ideaSay(it, it.reasons[m.reason]);
      html = `<p class="h11-step">1. Say why</p><div class="u11-why">${it.reasons.map((r,i)=>`<button type="button" data-why-r="${i}" class="${m.reason === i ? 'sel' : ''}">because ${h(r)}</button>`).join('')}</div>`
        + (sentence ? `${say(sentence, sentence, 'u11-prop')}<p class="h11-step">2. The group answers</p><div class="u11-ans"><button type="button" class="yes" data-meetyes="0">I agree.</button><button type="button" class="yes" data-meetyes="1">Good idea!</button>${NO_REASONS.map((t,i)=>`<button type="button" class="nope" data-meetno="${i}">${h(t)}</button>`).join('')}</div>` : '');
    }
    side.innerHTML = html;
    const have = IDEAS.filter(x=>owned(hm, x) > 0);
    box.querySelector('[data-mine]').innerHTML = have.length
      ? have.map(x=>`<button type="button" data-meetdrop="${x.id}" aria-label="Take back: ${h(x.label)}">${h(x.label)}${owned(hm, x) > 1 ? ' ×' + owned(hm, x) : ''} <i>✕</i></button>`).join('')
      : '<span>Free: 1 bedroom, 1 bathroom, a small kitchen.</span>';
    box.querySelector('[data-tally]').textContent = `Agree: ${m.yes} · Don’t agree: ${m.no}${m.yes >= 3 && !m.no ? ' · Try one polite no!' : ''}`;
  }

  /* ----- Our four rooms ----- */
  function paintRooms(slide){
    const box = slide.querySelector('[data-rooms]'); if(!box) return;
    const f = gget('furn', {}), hm = theHome();
    FOUR_ROOMS.forEach(r=>{
      const col = box.querySelector(`[data-room="${r.id}"]`), locked = r.need && !hm[r.need], mine = f[r.id] || {};
      col.classList.toggle('locked', !!locked);
      col.querySelectorAll('[data-thing]').forEach(b=>{ const n = mine[b.dataset.thing] || 0; b.disabled = !!locked; b.classList.toggle('sel', n > 0); b.querySelector('i').textContent = n > 1 ? '2' : n ? '1' : ''; });
      const lines = r.things.filter(t=>mine[t]).map(t=> mine[t] > 1 ? THINGS[t].two : THINGS[t].one);
      col.querySelector('[data-lines]').innerHTML = locked
        ? '<p>Not in your home. Buy it in the Design Meeting (1 coin).</p>'
        : lines.length ? say(r.look, r.look, 'h11-line head') + lines.map(l=>say(l, l, 'h11-line')).join('') : '<p>Tap things for this room.</p>';
    });
  }

  /* ----- Floor plan ----- */
  const planRooms = () => PLAN_ROOMS.filter(r=>r.has(theHome()));
  const thePlan = () => { const ok = planRooms().map(r=>r.id), p = gget('plan', []); return [0,1,2,3,4,5].map(i=> ok.includes(p[i]) ? p[i] : null); };
  const order = (a, b) => PLAN_ROOMS.findIndex(r=>r.id === a) - PLAN_ROOMS.findIndex(r=>r.id === b);
  function planSentences(p){
    const between = [], across = [], next = [];
    [[0,1,2],[3,4,5]].forEach(row=>{
      const [a,b,c] = row.map(i=>p[i]);
      if(a && b && c){ const [x, y] = [a, c].sort(order); between.push(betweenSay(b, x, y)); }
      [[a,b],[b,c]].forEach(pair=>{ if(pair[0] && pair[1]){ const [x, y] = pair.slice().sort(order); next.push(nextSay(x, y)); } });
    });
    [0,1,2].forEach(i=>{ if(p[i] && p[i+3]){ const [x, y] = [p[i], p[i+3]].sort(order); across.push(acrossSay(x, y)); } });
    const out = between.slice(0, 2).concat(across.slice(0, 2));
    next.forEach(s=>{ if(out.length < 6) out.push(s); });
    return out;
  }
  const planDone = () => { const p = thePlan(); return planRooms().every(r=>p.includes(r.id)) && planSentences(p).length >= 2; };
  const houseHtml = (kind, state, label) => {
    const slot = i => `<button type="button" class="u11-slot${state[i] ? ' filled' : ''}" data-slot="${kind}.${i}">${state[i] ? label(state[i]) : '<span class="plus">+</span>'}</button>`;
    return `<div class="u11-house"><div class="row">${[0,1,2].map(slot).join('')}</div><div class="hall">Hall</div><div class="row">${[3,4,5].map(slot).join('')}</div></div>`;
  };
  let picked = {plan:null, build:null};
  function paintPlan(slide){
    const box = slide.querySelector('[data-plan]'); if(!box) return;
    const rooms = planRooms(), p = thePlan(), lines = planSentences(p), hm = theHome();
    if(picked.plan && (p.includes(picked.plan) || !rooms.some(r=>r.id === picked.plan))) picked.plan = null;
    box.querySelector('[data-tray]').innerHTML = rooms.map(r=>`<button type="button" class="u11-tray${picked.plan === r.id ? ' sel' : ''}" data-tr="plan.${r.id}" ${p.includes(r.id) ? 'disabled' : ''}>${pic(r.id, 40)}<b>${h(r.word)}</b></button>`).join('');
    const out = [hm.garden ? 'garden' : '', hm.pool ? 'pool' : ''].filter(Boolean);
    box.querySelector('[data-houseplan]').innerHTML = houseHtml('plan', p, id=>`${pic(id, 52)}<b>${h(PLAN_ROOMS.find(r=>r.id === id).word)}</b>`) + (out.length ? `<p class="u11-out">Outside: ${out.map(x=>`${pic(x, 34)} ${x}`).join(' ')}</p>` : '');
    box.querySelector('[data-planlines]').innerHTML = lines.length ? lines.map(l=>say(l, l, 'h11-line')).join('') : '<p>Put two rooms next to each other.</p>';
    const msg = box.querySelector('[data-planmsg]');
    msg.textContent = planDone() ? 'Your floor plan is ready. Say the sentences.' : picked.plan ? 'Now tap a place in the house.' : 'Tap a room. Then tap a place. Tap a room in the house to take it out.';
    msg.classList.toggle('good', planDone());
  }

  /* ----- Build what you hear ----- */
  const theBuild = () => { const p = getS('build', []); return [0,1,2,3,4,5].map(i=>p[i] || null); };
  const clueMet = (c, p) => c.test(name => p.indexOf(name));
  const buildDone = () => { const p = theBuild(); return BUILD_CLUES.every(c=>clueMet(c, p)); };
  const BUILD_ICON = {'bedroom':'bedroom', 'living room':'livingroom', 'kitchen':'kitchen', 'study room':'study', 'bathroom':'bathroom', 'balcony':'balcony'};
  function paintHear(slide){
    const box = slide.querySelector('[data-hear]'); if(!box) return;
    const p = theBuild();
    if(picked.build && p.includes(picked.build)) picked.build = null;
    box.querySelector('[data-tray]').innerHTML = BUILD_ROOMS.map(r=>`<button type="button" class="u11-tray${picked.build === r ? ' sel' : ''}" data-tr="build.${r}" ${p.includes(r) ? 'disabled' : ''}>${pic(BUILD_ICON[r], 40)}<b>${h(r)}</b></button>`).join('');
    box.querySelector('[data-househear]').innerHTML = houseHtml('build', p, r=>`${pic(BUILD_ICON[r], 52)}<b>${h(r)}</b>`);
    box.querySelectorAll('[data-clue]').forEach(el=> el.classList.toggle('met', clueMet(BUILD_CLUES[+el.dataset.clue], p)));
    const msg = box.querySelector('[data-hearmsg]');
    msg.textContent = buildDone() ? 'You built it! Great listening.' : 'Listen to each clue. Move the rooms until every clue has ✓.';
    msg.classList.toggle('good', buildDone());
  }

  /* ----- Our script ----- */
  const scriptSet = () => Object.assign({reason: GROUP_REASONS[0], practiced: []}, gget('script', {}));
  function scriptParts(){
    const hm = theHome(), st = scriptSet(), f = gget('furn', {});
    const features = homeLines(hm);
    const half = Math.max(3, Math.ceil(features.length / 2));
    const s1 = ['Hello. This is our dream home.'].concat(features.slice(0, half));
    const s2 = features.slice(half).concat(costSay(homeCost(hm)));
    const room = FOUR_ROOMS.find(r=> (!r.need || hm[r.need]) && r.things.some(t=>(f[r.id] || {})[t]));
    const s3 = planSentences(thePlan()).slice(0, 2);
    if(room) s3.push(room.look, ...room.things.filter(t=>f[room.id][t]).slice(0, 2).map(t=> f[room.id][t] > 1 ? THINGS[t].two : THINGS[t].one));
    const s4 = [reasonSay(st.reason), 'Thank you. Any questions?'];
    const roles = ['Say hello and the rooms', 'Say the features and the coins', 'Show the floor plan', 'Finish'];
    const parts = size() === 3 ? [s1, s2, s3.concat(s4)] : [s1, s2, s3, s4];
    return parts.map((lines, i)=>({lines, role: size() === 3 && i === 2 ? 'Show the floor plan and finish' : roles[i]}));
  }
  function paintScript(slide){
    const box = slide.querySelector('[data-script]'); if(!box) return;
    const st = scriptSet(), parts = scriptParts(), done = st.practiced.filter(i=>i < parts.length);
    box.querySelectorAll('[data-size]').forEach(b=>{ const on = +b.dataset.size === size(); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    box.querySelectorAll('[data-reason]').forEach(b=>{ const on = b.dataset.reason === st.reason; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    const cols = box.querySelector('[data-cols]');
    cols.className = 'h11-cols n' + parts.length;
    cols.innerHTML = parts.map((p,i)=>`<div class="${done.includes(i) ? 'done' : ''}"><h3>Student ${i + 1}</h3><em>${h(p.role)}</em>${p.lines.map(l=>say(l, l, 'h11-line')).join('')}${p.lines.length < 2 && !planDone() ? '<p>Finish your floor plan first.</p>' : ''}<button type="button" class="pr-btn ghost" data-prac="${i}">${done.includes(i) ? 'Practiced ✓' : 'I practiced'}</button></div>`).join('');
    box.querySelector('[data-scriptmsg]').textContent = done.length === parts.length ? 'Everyone practiced. Now do the rehearsal check.' : 'Practice your lines two times. Then tap "I practiced".';
  }

  /* ----- Rehearsal check ----- */
  function paintRehearsal(slide){
    const box = slide.querySelector('[data-reh]'); if(!box) return;
    const counts = gget('counts', {}), n = size();
    box.querySelector('[data-counters]').innerHTML = Array.from({length:n}, (_,i)=>`<div><b>Student ${i + 1}</b><button type="button" data-count-minus="${i}" aria-label="One less">−</button><span>${counts[i] || 0}</span><button type="button" data-count-plus="${i}" aria-label="One more">+</button></div>`).join('');
    const r = getS('reh', {}), rated = REHEARSAL.every((x,i)=>r[i]);
    const low = Array.from({length:n}, (_,i)=>counts[i] || 0).some(c=>c < 2), fix = REHEARSAL.filter((x,i)=>r[i] && r[i] < 3).length;
    const msg = box.querySelector('[data-rehmsg]');
    msg.textContent = !rated ? 'Count the sentences. Then choose for each line.' : !low && !fix ? 'Your group is ready!' : `Practice again: ${low ? 'everyone needs 2 sentences or more. ' : ''}${fix ? fix + (fix === 1 ? ' line is' : ' lines are') + ' not Yes! yet.' : ''}`;
    msg.classList.toggle('good', rated && !low && !fix);
  }

  /* ----- Expo awards ----- */
  function paintAwards(slide){
    const box = slide.querySelector('[data-awards]'); if(!box) return;
    const a = gget('awards', {});
    box.querySelectorAll('[data-award]').forEach(b=>{ const [id, n] = b.dataset.award.split('.'); const on = a[id] === +n; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    box.querySelectorAll('[data-winner]').forEach(el=>{ const n = a[el.dataset.winner]; el.textContent = n ? `Group ${n}!` : 'Which group?'; });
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
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent.';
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

  const sizeButtons = () => `<div class="pr-row u11-size"><b>Students in our group:</b>${[3,4].map(n=>`<button type="button" class="pr-btn ghost" data-size="${n}" aria-pressed="false">${n}</button>`).join('')}</div>`;

  function build(add, W){
    /* ===== Start ===== */
    add(0, 'Design a Home', `<div class="pr-hero">${photo('cover')}<p class="pr-big">Unit 11: Your group builds one dream home</p></div>`);
    add(0, 'Today your group can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});

    /* ===== Engage ===== */
    add(1, 'Style Vote', `<div class="u11-votes" data-vote>${VOTES.map(v=>`<div class="pair">${['a','b'].map(s=>`<button type="button" data-vt="${v.id}.${s}">${photo(v[s].pic)}<b>${h(v[s].name)}</b><span class="n">0</span></button>`).join('<em>or</em>')}</div>`).join('')}</div>${W.list(VOTE_STEPS)}<div class="pr-row"><button type="button" class="pr-btn ghost" data-votereset>Count again</button>${W.done('s1','We voted')}</div>`, {tight:true, cls:'votes'});

    /* ===== Words ===== */
    add(2, 'Design words', `<div class="u11-words">${DESIGN_WORDS.map(w=>`<button type="button" data-say="${h(w.say)}">${w.pic ? photo(w.pic) : `<i>${pic(w.icon, 150)}</i>`}<b>${h(w.word)}</b><span>${h(w.say)}</span></button>`).join('')}</div><p class="pr-note">Tap a card. Hear the sentence. Say it.</p>`, {tight:true, cls:'words'});
    add(2, 'Where is it?', `<div class="u11-preps">${PREPS.map(p=>`<button type="button" data-say="${h(p.say)}">${prepDiagram(p.id)}<b>${h(p.word)}</b><span>${h(p.say)}</span></button>`).join('')}</div><p class="pr-note">Your key words today: <b>next to</b>, <b>between</b>, <b>across from</b>.</p>`, {tight:true, cls:'preps'});
    add(2, 'Pen and Book Challenge', `<div class="u11-act" data-act data-i="-1" data-pic="0"><p class="n" data-actn></p><p class="t" data-actt></p><div class="p" data-actp></div><div class="pr-row"><button type="button" class="pr-btn" data-actnext>Next action →</button><button type="button" class="pr-btn ghost" data-acthear>Hear it again</button><button type="button" class="pr-btn ghost" data-actpic>Show the picture</button></div></div><div class="pr-row">${W.done('s2','We did the actions')}</div>`, {tight:true, cls:'actslide'});

    /* ===== Places ===== */
    add(3, 'Our Neighborhood', `<div class="u11-places">${PLACES.map(p=>`<button type="button" data-say="${h(placeSay(p))}">${placeIcon(p.id, 130)}<b>${h(p.word)}</b></button>`).join('')}</div><p class="pr-note">A good home is near good places. Which two places do you want near your home? Tell your group.</p>`, {tight:true, cls:'places'});
    add(3, 'Mystery Place', `<div class="u11-myst" data-myst>${mapHtml()}<div class="side"><p class="n" data-mn></p><button type="button" class="pr-btn" data-mhear>${icon('play',{size:22})} Hear the clue</button><p class="q" data-mq></p><p class="m" data-mm aria-live="polite"></p><button type="button" class="pr-btn ghost" data-mnext>Next clue →</button><p class="pr-note">Then make one clue for your partner.</p>${W.done('s3','We found the places')}</div></div>`, {tight:true, cls:'mystery'});

    /* ===== Meeting ===== */
    add(4, 'Because Bridge', `<div class="u11-pat four">${BECAUSE.map(p=>{ const i = p.say.indexOf(' because '); return `<button type="button" class="u11-patcard" data-say="${h(p.say)}">${photo(p.pic)}<b>${h(p.say.slice(0, i))}</b><span>${h(p.say.slice(i + 1))}</span></button>`; }).join('')}</div>${W.list(BECAUSE_STEPS)}`, {tight:true, cls:'pat'});
    add(4, 'Agree or don’t agree', `<div class="u11-agree"><div class="yes"><h3>Agree</h3>${AGREE_PHRASES.map(x=>say(x)).join('')}</div><div class="nope"><h3>Don’t agree (be polite)</h3>${DISAGREE_PHRASES.map(x=>say(x)).join('')}</div></div><p class="pr-note">Always say why: <b>I don’t agree. A pool is expensive.</b></p>`, {tight:true, cls:'agree'});
    add(4, 'Idea Dice', `<div class="u11-dice" data-dice data-i="-1" data-d="-1" data-show="0"><div class="pair"><div class="die" data-die1></div><div class="die" data-die2></div></div><div class="model" data-model></div><div class="pr-row"><button type="button" class="pr-btn" data-roll>Roll the dice</button><button type="button" class="pr-btn ghost" data-dicehear>Hear the idea</button><button type="button" class="pr-btn ghost" data-dicemodel>Show a model answer</button></div></div><div class="pr-row">${W.done('s4','We rolled and talked')}</div>`, {tight:true, cls:'diceslide'});
    add(4, 'The Design Meeting: rules', `<div class="u11-costs">${IDEAS.map(c=>`<div class="c"><span class="ic">${pic(c.icon, 44)}</span><b>${h(c.label)}</b><span class="n">${Array.from({length:c.cost}, ()=>coinSvg(true)).join('')}</span></div>`).join('')}</div>${W.list(MEETING_RULES)}${sizeButtons()}<p class="pr-note">Your group has ${BUDGET_GROUP} coins together.</p>`, {tight:true, cls:'costs'});
    add(4, 'The Design Meeting', `<div class="u11-meet" data-meet><div class="left"><div class="bar" data-bar></div><p class="turn" data-turn></p><div class="ideas">${IDEAS.map(it=>`<button type="button" data-idea="${it.id}">${pic(it.icon, 58)}<b>${h(it.label)}</b><span class="cost">${Array.from({length:it.cost}, ()=>coinSvg(true)).join('')}</span><span class="tag"></span></button>`).join('')}</div><div class="mine" data-mine></div></div><div class="right"><div data-side></div><p class="tally" data-tally></p><div class="pr-row">${W.done('s5','Our group agreed')}<button type="button" class="pr-btn ghost" data-meetreset>Start again</button></div></div></div>`, {tight:true, cls:'meetslide'});

    /* ===== Our home ===== */
    add(5, 'Our Four Rooms', `<div class="u11-rooms4" data-rooms>${FOUR_ROOMS.map(r=>`<div class="col" data-room="${r.id}"><h3>${h(r.word)}</h3><div class="things">${r.things.map(t=>`<button type="button" data-thing="${t}">${pic(THINGS[t].icon, 42)}<b>${h(THING_NAMES[t])}</b><i></i></button>`).join('')}</div><div class="lines" data-lines></div></div>`).join('')}</div><p class="pr-note">One student takes one room. Tap once for one thing. Tap twice for two. Then say your sentences.</p>`, {tight:true, cls:'rooms4'});
    add(5, 'Our Floor Plan', `<div class="h11-plan" data-plan><div class="main"><div class="tray" data-tray></div><div data-houseplan></div></div><div class="side"><h3>Where are the rooms?</h3><div data-planlines></div><button type="button" class="pr-btn ghost" data-planclear>Start again</button></div><p class="msg" data-planmsg></p></div>`, {tight:true, cls:'planslide'});

    /* ===== Listen ===== */
    add(6, PITCH.title, `<div class="pr-hero small">${photo('living')}</div>${play('data-talk="1"', 'Listen')}<p class="pr-big">Listen to a designer. Then answer four questions.</p><div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button></div>`, {tight:true, cls:'book'});
    add(6, 'What did you hear?', quizGrid('pt', PITCH.tasks, q=>q.q, 'four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="2">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});
    add(6, 'Build what you hear', `<div class="h11-plan" data-hear><div class="main"><div class="tray" data-tray></div><div data-househear></div></div><div class="side"><h3>Clues: tap to hear</h3>${BUILD_CLUES.map((c,i)=>`<button type="button" class="h11-line clue" data-clue="${i}" data-say="${h(c.say)}">${h(c.say)}</button>`).join('')}<button type="button" class="pr-btn ghost" data-hearclear>Start again</button></div><p class="msg" data-hearmsg></p></div>`, {tight:true, cls:'planslide'});
    add(6, 'Model It: AVOID or DO THIS?', `<div class="u11-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid, MODEL_LABELS)}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good, MODEL_LABELS)}</div></div><div class="u11-cues">${MODEL_IT.cues.map(c=>`<button type="button" data-say="${h(c.text)}"><b>${h(c.head)}</b><span>${h(c.text)}</span></button>`).join('')}</div><div class="pr-row">${W.done('s6b','I can hear the difference')}</div>`, {tight:true, cls:'mi'});

    /* ===== Expo ===== */
    add(7, 'Our Script', `<div class="h11-script" data-script><div class="top">${sizeButtons()}<div class="pr-row"><b>We want this home because</b>${GROUP_REASONS.map(r=>`<button type="button" class="pr-btn ghost" data-reason="${h(r)}" aria-pressed="false">${h(r)}</button>`).join('')}</div></div><div data-cols></div><p class="msg" data-scriptmsg></p></div>`, {tight:true, cls:'scriptslide'});
    add(7, 'Rehearsal check', `<div class="u11-reh" data-reh><div class="counts"><p class="pr-label">Present to another group one time. They count each student’s sentences.</p><div data-counters></div></div><div>${W.rate('reh', REHEARSAL, SCALE)}<p class="msg" data-rehmsg></p></div></div>`, {tight:true, cls:'rehslide'});
    add(7, 'Safety Net', `<div class="u11-sn">${SAFETY_NET.map(s=>`<button type="button" data-say="${h(s.ex || s.say)}"><i>${ICON[s.ic]}</i><b>${h(s.head)}</b><span>${h(s.say)}</span></button>`).join('')}</div>`, {tight:true, cls:'sn'});
    add(7, 'Home Expo', `<div class="u11-expo"><div>${W.list(EXPO_STEPS)}${W.clock(180)}<p class="pr-note">Your talk is about 2 to 3 minutes. A little shorter or longer is OK.</p></div><div class="lines"><p class="pr-label">Your teacher listens for:</p><ul>${LESSON_OBJECTIVES.map(o=>`<li>${h(o)}</li>`).join('')}</ul><p>Yes! &nbsp; Almost &nbsp; Not yet</p></div></div><div class="pr-row">${W.done('s8','We showed our home')}</div>`, {tight:true, cls:'expo'});
    add(7, 'Expo Awards', `<div class="u11-awards" data-awards>${AWARDS.map(a=>`<div><h3>${h(a.head)}</h3><p class="win" data-winner="${a.id}"></p><div class="nums">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-award="${a.id}.${n}" aria-pressed="false" aria-label="${h(a.head)}: group ${n}">${n}</button>`).join('')}</div>${say(a.say)}</div>`).join('')}</div><p class="pr-note">The class chooses. Do not choose your own group.</p>`, {tight:true, cls:'awards'});
    add(7, 'Peer Feedback: 1 Star and 1 Wish', `${W.list(FEEDBACK.steps)}<div class="u11-fb"><div class="star"><span>${ICON.star}</span><h3>1 Star</h3>${FEEDBACK.star.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div><div class="wish"><span>${ICON.wish}</span><h3>1 Wish</h3>${FEEDBACK.wish.map(s=>`<button type="button" data-say="${h(s)}">${h(s)}</button>`).join('')}</div></div>`, {tight:true, cls:'fb'});
    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(7, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">Choose the best answer.</p>${quizGrid('ex', EXIT_CFG.questions, q=>q.q, 'u11-exq')}</div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Goodbye', `<p class="pr-huge">You did it!</p><p class="pr-big">This was the last unit. Great work, designers!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  function check(){
    const done = getS('done', []);
    if(done.includes('s1')) markActivityComplete('s1', {completionStatus:'reached'});
    if(done.includes('s2')) markActivityComplete('s2', {completionStatus:'completed'});
    if(done.includes('s3') && mystState().got.length) markActivityComplete('s3', {score:`${mystState().got.length}/${MYSTERY.length} places`});
    if(done.includes('s4')) markActivityComplete('s4', {completionStatus:'completed'});
    if(done.includes('s5') && boughtCount()) markActivityComplete('s5', {score:`${homeCost(theHome())}/${BUDGET_GROUP} coins`, answers: homeLines(theHome()).join(' ')});
    if(boughtCount() && planDone()) markActivityComplete('s6', {completionStatus:'completed', answers: planSentences(thePlan()).join(' ')});
    if(done.includes('s6b') && allDone('pt', PITCH.tasks)) markActivityComplete('s6b', {score:`${rightCount('pt', PITCH.tasks)}/${PITCH.tasks.length}`});
    const sp = scriptSet().practiced.filter(i=>i < size()).length;
    if(sp >= size()) markActivityComplete('s7', {score:`${size()} students`, answers: scriptParts().map(p=>p.lines.join(' ')).join(' | ')});
    if(done.includes('s8')) markActivityComplete('s8', {completionStatus:'completed'});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s11', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  let diceTimer = null;
  function stop(){ if(diceTimer){ clearInterval(diceTimer); diceTimer = null; } Games.stop(); }
  function click(t, slide, deck){
    if(Games.click(t, slide, deck)) return true;
    const d = t.dataset;
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.talk !== undefined){ speakItems(PITCH.lines.map(text=>({text, opts:VOICE.B}))); return true; }

    if(d.vt !== undefined){
      const [id, s] = d.vt.split('.'), v = gget('votes', {}); v[id] = v[id] || {}; v[id][s] = (v[id][s] || 0) + 1; gset('votes', v); paintVote(slide);
      speak(voteSay(VOTES.find(x=>x.id === id)[s].name)); return true;
    }
    if(d.votereset !== undefined){ gset('votes', {}); paintVote(slide); return true; }

    if(d.actnext !== undefined){ const b = t.closest('[data-act]'); b.dataset.i = (+b.dataset.i + 1) % ACTIONS.length; b.dataset.pic = '0'; paintAction(slide); speak(ACTIONS[+b.dataset.i].say); return true; }
    if(d.acthear !== undefined){ const i = +t.closest('[data-act]').dataset.i; if(i >= 0) speak(ACTIONS[i].say); return true; }
    if(d.actpic !== undefined){ const b = t.closest('[data-act]'); b.dataset.pic = b.dataset.pic === '1' ? '0' : '1'; paintAction(slide); return true; }

    if(d.mhear !== undefined){ speak(MYSTERY[mystState().i].say); return true; }
    if(d.mnext !== undefined){ const st = mystState(); st.i = (st.i + 1) % MYSTERY.length; setS('myst', st); paintMystery(slide); speak(MYSTERY[st.i].say); return true; }
    if(d.place !== undefined){
      const st = mystState(), q = MYSTERY[st.i];
      if(d.place === q.id){ if(!st.got.includes(st.i)) st.got.push(st.i); setS('myst', st); paintMystery(slide); speak(placeSay(PLACES.find(p=>p.id === q.id))); check(); }
      else shake(t);
      return true;
    }

    if(d.roll !== undefined){
      const b = t.closest('[data-dice]'); if(diceTimer) return true;
      let n = 0; b.dataset.show = '0';
      diceTimer = setInterval(()=>{
        b.dataset.i = Math.floor(Math.random() * DICE_IDEAS.length); b.dataset.d = Math.floor(Math.random() * DICE_DO.length); paintDice(slide);
        if(++n >= 8){ clearInterval(diceTimer); diceTimer = null; speak(DICE_IDEAS[+b.dataset.i].say); }
      }, 90);
      return true;
    }
    if(d.dicehear !== undefined){ const i = +t.closest('[data-dice]').dataset.i; if(i >= 0) speak(DICE_IDEAS[i].say); return true; }
    if(d.dicemodel !== undefined){ const b = t.closest('[data-dice]'); if(+b.dataset.i >= 0){ b.dataset.show = '1'; paintDice(slide); } return true; }

    if(d.size !== undefined){ gset('size', +d.size); paintScript(slide); slide.querySelectorAll('[data-size]').forEach(b=>{ const on = +b.dataset.size === size(); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }); return true; }

    if(d.idea !== undefined){ const m = meet(); m.sel = d.idea; m.reason = null; m.note = ''; gset('meet', m); paintMeet(slide); return true; }
    if(d.whyR !== undefined){ const m = meet(); m.reason = +d.whyR; gset('meet', m); paintMeet(slide); const it = IDEAS.find(x=>x.id === m.sel); speak(ideaSay(it, it.reasons[m.reason])); return true; }
    if(d.meetyes !== undefined || d.meetno !== undefined){
      const m = meet(), hm = theHome(), it = IDEAS.find(x=>x.id === m.sel); if(!it) return true;
      if(d.meetyes !== undefined){
        if(homeCost(hm) + it.cost <= BUDGET_GROUP){ if(typeof hm[it.key] === 'number') hm[it.key] = Math.min(it.max, hm[it.key] + 1); else hm[it.key] = true; gset('home', hm); }
        m.yes++; m.note = `Bought: ${it.label}.`; speak(d.meetyes === '1' ? 'Good idea!' : 'I agree.');
      } else { m.no++; m.note = `Not bought: ${it.label}.`; speak(NO_REASONS[+d.meetno]); }
      m.sel = null; m.reason = null; m.turn++; gset('meet', m); paintMeet(slide); check(); return true;
    }
    if(d.meetdrop !== undefined){
      const hm = theHome(), it = IDEAS.find(x=>x.id === d.meetdrop);
      if(typeof hm[it.key] === 'number') hm[it.key] = Math.max(1, hm[it.key] - 1); else hm[it.key] = false;
      gset('home', hm); paintMeet(slide); return true;
    }
    if(d.meetreset !== undefined){ gset('home', freshHome()); gset('meet', {}); gset('plan', []); gset('furn', {}); gset('script', {}); paintMeet(slide); return true; }

    if(d.thing !== undefined){
      const room = t.closest('[data-room]').dataset.room, f = gget('furn', {}); f[room] = f[room] || {};
      f[room][d.thing] = ((f[room][d.thing] || 0) + 1) % 3; gset('furn', f); paintRooms(slide);
      if(f[room][d.thing]) speak(f[room][d.thing] > 1 ? THINGS[d.thing].two : THINGS[d.thing].one); return true;
    }

    if(d.tr !== undefined){ const i = d.tr.indexOf('.'), kind = d.tr.slice(0, i), id = d.tr.slice(i + 1); picked[kind] = picked[kind] === id ? null : id; if(kind === 'plan') paintPlan(slide); else paintHear(slide); return true; }
    if(d.slot !== undefined){
      const [kind, n] = d.slot.split('.'), p = kind === 'plan' ? thePlan() : theBuild(), i = +n;
      if(p[i]){ p[i] = null; picked[kind] = null; }
      else if(picked[kind]){ p[i] = picked[kind]; picked[kind] = null; }
      else return true;
      if(kind === 'plan'){ gset('plan', p); paintPlan(slide); } else { setS('build', p); paintHear(slide); }
      check(); return true;
    }
    if(d.planclear !== undefined){ gset('plan', []); picked.plan = null; paintPlan(slide); return true; }
    if(d.hearclear !== undefined){ setS('build', []); picked.build = null; paintHear(slide); return true; }

    if(d.reason !== undefined){ const st = scriptSet(); st.reason = d.reason; gset('script', st); paintScript(slide); speak(reasonSay(d.reason)); return true; }
    if(d.prac !== undefined){ const st = scriptSet(), i = +d.prac, k = st.practiced.indexOf(i); if(k >= 0) st.practiced.splice(k, 1); else st.practiced.push(i); gset('script', st); paintScript(slide); check(); return true; }

    if(d.countPlus !== undefined || d.countMinus !== undefined){
      const c = gget('counts', {}), i = d.countPlus !== undefined ? d.countPlus : d.countMinus;
      c[i] = Math.max(0, (c[i] || 0) + (d.countPlus !== undefined ? 1 : -1)); gset('counts', c); paintRehearsal(slide); return true;
    }
    if(d.award !== undefined){ const [id, n] = d.award.split('.'), a = gget('awards', {}); a[id] = a[id] === +n ? 0 : +n; gset('awards', a); paintAwards(slide); return true; }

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
    sl.querySelectorAll('[data-size]').forEach(b=>{ const on = +b.dataset.size === size(); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    paintVote(sl); paintAction(sl); paintMystery(sl); paintDice(sl); paintMeet(sl); paintRooms(sl);
    paintPlan(sl); paintHear(sl); paintScript(sl); paintRehearsal(sl); paintAwards(sl);
    Games.paint(sl);
    exitPaint(sl);
  }

  const SECTION_TITLE = {s1:'Style Vote', s2:'Pen and Book Challenge', s3:'Mystery Place', s4:'Idea Dice', s5:'The Design Meeting', s6:'Our Floor Plan', s6b:'A Designer’s Pitch', s7:'Our Script', s8:'Home Expo', s11:'Check yourself', exit:'Exit ticket'};
  window.Deck = LessonSlides.create({
    key:'efc_u11', label:'Unit 11 slides', parts:PARTS, refreshPart:6, build, check, click, input, draw, stop,
    sectionSlide: (key, s) => SECTION_TITLE[key] === s.title,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
