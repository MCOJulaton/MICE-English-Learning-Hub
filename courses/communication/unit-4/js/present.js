/* ===================== UNIT 4 SLIDES =====================
   My School: Places Around Campus and Giving Directions. The lesson itself. The projector, phones
   and iPads show these same slides (engine: js/lesson-slides.js). Content comes from data.js.
   This file also draws the campus map and runs the map activities (spot the difference, watch the
   walk, listen and find). check() below turns what a checked-in student does into the progress records
   (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Places','Where?','How?','Listen','Practice','Our Map','Reflect'];
  const SECTION_PART = {s1:0, s2:1, s3:2, s4:3, s5:4, s6:6, s7:7};
  /* The line at the top of the first slide in each step, so the class sees how the steps connect. */
  /* Teacher asks, the class answers. The places in show light up on the map. */
  const ASK_CLASS = [
    {q:'Excuse me, where is the library?',       a:'It’s opposite the cafeteria.', who:'B', show:['library','cafeteria']},
    {q:'Excuse me, where is the restroom?',      a:'It’s next to the cafeteria.',  who:'B', show:['restroom','cafeteria']},
    {q:'Excuse me, where is the main building?', a:'It’s opposite the library.',   who:'B', show:['main','library']},
    {q:'Excuse me, where is the cafeteria?',     a:'It’s between the library and the restroom.', who:'N', show:['cafeteria','library','restroom']}
  ];
  const bridge = text => `<p class="u4-bridge"><b>Nok:</b> ${h(text)}</p>`;

  const h = s => esc(s);
  const img = (file, alt) => `<img src="../../../assets/images/${file}" alt="${h(alt || '')}">`;
  const photo = key => img(PIC[key].file, PIC[key].alt);
  const say = (text, label) => `<button type="button" class="pr-chip" data-say="${h(text)}">${h(label || text)}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(x=>say(x)).join('')}</div>`;
  const play = (attr, label) => `<button type="button" class="pr-play" ${attr}>${icon('play',{size:44})}<span>${h(label || 'Play')}</span></button>`;
  const quizGrid = (prefix, items, title, cls) => `<div class="pr-quiz ${cls || ''}">${items.map((q,n)=>`<div data-q="${prefix}${n}"><p>${h(title(q))}</p>${q.options.map((o,i)=>`<button type="button" class="${i===q.correct ? 'key' : ''}" data-pick="${i}" aria-pressed="false">${h(o)}</button>`).join('')}</div>`).join('')}</div>`;
  const bubbles = lines => `<div class="u4-chat">${lines.map(l=>`<button type="button" class="u4-bub ${l.who === 'A' ? 'a' : 'b'}" data-vsay="${l.who}|${h(l.text)}"><i>${l.who === 'A' ? 'Visitor' : 'Guide'}</i><span>${h(l.text)}</span></button>`).join('')}</div>`;

  /* ----- Direction arrows ----- */
  const svg = body => `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ARROW = {
    up:    svg('<path d="M32 56V10M16 26 32 10l16 16"/>'),
    left:  svg('<path d="M46 56V30a8 8 0 0 0-8-8H12M24 10 12 22l12 12"/>'),
    right: svg('<path d="M18 56V30a8 8 0 0 1 8-8h26M40 10l12 12-12 12"/>'),
    past:  svg('<rect x="8" y="22" width="20" height="20" rx="3" stroke-width="5"/><path d="M46 56V10M34 22l12-12 12 12"/>'),
    cross: svg('<path d="M6 22h14M44 22h14M6 42h14M44 42h14" stroke-width="5"/><path d="M32 58V8M20 20 32 8l12 12"/>'),
    onl:   svg('<rect x="6" y="14" width="20" height="20" rx="3" fill="currentColor" stroke-width="4"/><path d="M46 58V10M36 20l10-10 10 10"/>'),
    onr:   svg('<rect x="38" y="14" width="20" height="20" rx="3" fill="currentColor" stroke-width="4"/><path d="M18 58V10M8 20l10-10 10 10"/>'),
    front: svg('<rect x="18" y="6" width="28" height="18" rx="3" fill="currentColor" stroke-width="4"/><path d="M32 58V34M22 44l10-10 10 10"/>'),
    stop:  svg('<path d="M22 8h20l14 14v20L42 56H22L8 42V22z" fill="currentColor"/>')
  };

  /* ----- The campus map ----- */
  const pct = (v, of) => (v / of * 100).toFixed(2) + '%';
  const box = r => `left:${pct(r.x, MAP.w)};top:${pct(r.y, MAP.h)};width:${pct(r.w, MAP.w)};height:${pct(r.h, MAP.h)}`;
  /* The picture comes from map-art.js. On top of it sit clear boxes, one for each place, that can
     light up or be tapped. opts: tap (places are buttons), on [keys lit], hide [keys shown as ?],
     walker, path (route key), school (another map), cls */
  function campus(opts){
    const o = opts || {};
    const at = placesAt(o.school);
    const places = Object.keys(at).map(k => {
      const hidden = (o.hide || []).includes(k), lit = (o.on || []).includes(k);
      const cls = `u4-pl${lit ? ' lit' : ''}${hidden ? ' hid' : ''}`;
      return o.tap ? `<button type="button" class="${cls}" style="${box(at[k])}" data-pl="${k}" aria-label="${h(place(k).word)}"></button>`
        : `<div class="${cls}" style="${box(at[k])}" data-pl="${k}"></div>`;
    }).join('');
    let line = '';
    if(o.path){
      const pts = [[MAP.start.x, MAP.start.y]].concat(ROUTES[o.path].map(s => [s[1], s[2]]));
      const d = pts.map(p=>p.join(',')).join(' ');
      line = `<svg class="u4-line" viewBox="0 0 ${MAP.w} ${MAP.h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${d}" fill="none" stroke="#fff" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${d}" fill="none" stroke="#E4572E" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 18"/></svg>`;
    }
    const walker = o.walker === false ? '' : `<div class="u4-me" data-me style="left:${pct(MAP.start.x, MAP.w)};top:${pct(MAP.start.y, MAP.h)}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#E4572E" stroke-width="3.5"/><path d="M20 7 30 30 20 25 10 30z" fill="#E4572E"/></svg></div>`;
    return `<div class="u4-mapwrap ${o.cls || ''}"><div class="u4-map" role="img" aria-label="Map of a school campus">${MapArt(o.hide, {diff:o.diff, school:o.school})}${line}${places}${walker}</div></div>`;
  }

  /* ----- What you can say now: one more step on each of these slides ----- */
  const ladderSlide = (W, n) => `<div class="u4-two">${campus({walker:false, cls:'mini', on:n === 1 ? ['library','cafeteria','classroom','office'] : ['library','cafeteria']})}<div class="u4-side"><ol class="u4-ladder">${LADDER.slice(0, n).map((r, i) => `<li class="${i === n - 1 ? 'new' : ''}"><b>${r.step}</b><div>${r.lines.map(l=>`<button type="button" data-vsay="${l.who}|${h(l.text)}">${h(l.text)}</button>`).join('')}</div></li>`).join('')}</ol><p class="u4-try"><b>Try it now:</b> ${h(LADDER[n - 1].try)}</p></div></div>`;

  /* ----- Big photo: tap a place card to see it large. It sits inside the slide, so changing slides
     also removes it. showModal puts it above the scaled slide, in full screen too. ----- */
  function zoomClose(d){ d.close(); d.remove(); }
  function zoomOpen(slide, key){
    const d = document.createElement('dialog'), word = place(key).word;
    d.className = 'u4-zoom';
    d.setAttribute('aria-label', word);
    d.innerHTML = `<button type="button" class="u4-zoompic" data-zoomclose aria-label="Close the photo">${photo(key)}</button>
      <div class="u4-zoombar"><b>${h(word)}</b><button type="button" class="pr-btn" data-say="${h(word)}">${icon('play',{size:22})} Listen</button><button type="button" class="pr-btn ghost" data-zoomclose>Close</button></div>`;
    d.addEventListener('click', e => { if(e.target === d) zoomClose(d); });
    d.addEventListener('cancel', () => zoomClose(d));   /* the Esc key */
    d.addEventListener('close', () => d.remove());
    slide.querySelectorAll('.u4-zoom').forEach(zoomClose);
    slide.appendChild(d);
    d.showModal();
  }

  /* ----- Spot the difference: tap a change in either picture ----- */
  const spotXY = d => { if(!d.place) return d; const b = placesAt('beach')[d.place]; return {x:b.x + b.w / 2 + d.dx, y:b.y + d.dy}; };
  const spotMap = (letter, diff) => `<figure><figcaption>${SCHOOLS.beach.name}: Picture ${letter}</figcaption><div class="u4-mapwrap"><div class="u4-map">${MapArt([], {diff, school:'beach'})}${SPOT.map((d,i)=>`<button type="button" class="u4-diff" style="left:${pct(spotXY(d).x, MAP.w)};top:${pct(spotXY(d).y, MAP.h)}" data-diff="${i}" aria-label="Difference ${i + 1}"></button>`).join('')}</div></div></figure>`;
  const spotSlide = W => `<div class="u4-spot" data-spotbox>${spotMap('A', [])}${spotMap('B', SPOT.map(d=>d.key))}</div>
    <p class="u4-spotmsg" data-spotmsg aria-live="polite">Six things are different. Find them with a partner. Tap one.</p>
    <div class="pr-row"><button type="button" class="pr-btn ghost" data-spotall>Show all</button>${W.done('s1','We played')}</div>`;
  function spotFound(slide, list){
    list.forEach(i => slide.querySelectorAll(`[data-diff="${i}"]`).forEach(b => b.classList.add('on')));
    const n = new Set([...slide.querySelectorAll('.u4-diff.on')].map(b => b.dataset.diff)).size;
    slide.querySelector('[data-spotmsg]').textContent = list.length === 1 ? `${SPOT[list[0]].say}  (${n} of ${SPOT.length})` : `${n} of ${SPOT.length}. Say the place names.`;
  }

  /* ----- Listen and show: hear a command, show it with a hand, then check ----- */
  const showSlide = W => `<div class="u4-two"><div class="u4-side">${W.list(SHOW_STEPS)}</div>
    <div class="u4-cmd" data-cmdbox><div class="u4-cmdcard" data-cmdcard><b>?</b></div>
    <div class="pr-row"><button type="button" class="pr-btn" data-cmdlisten>${icon('play',{size:22})} Listen</button><button type="button" class="pr-btn ghost" data-cmdshow disabled>Show</button></div></div></div>`;
  function cmdClick(t, box){
    const card = box.querySelector('[data-cmdcard]'), show = box.querySelector('[data-cmdshow]');
    if(t.dataset.cmdlisten !== undefined){
      let i = +box.dataset.i;
      if(box.dataset.open !== '0'){ const last = i; do { i = Math.floor(Math.random() * COMMANDS.length); } while(i === last); box.dataset.i = i; box.dataset.open = '0'; card.innerHTML = '<b>?</b>'; }
      show.disabled = false; speak(COMMANDS[i].say); return true;
    }
    if(t.dataset.cmdshow !== undefined){
      const c = COMMANDS[+box.dataset.i]; box.dataset.open = '1'; show.disabled = true;
      card.innerHTML = `${ARROW[c.ic]}<span>${h(c.say)}</span>`; return true;
    }
    return false;
  }

  /* ----- Watch the walk: one step at a time ----- */
  const walkSlide = key => `<div class="u4-two" data-walkbox="${key}" data-n="0">${campus({on:[key]})}
    <div class="u4-side"><p class="u4-ask">${h(`Excuse me, how can I get to the ${place(key).word}?`)}</p>
    <ol class="u4-stepsline">${ROUTES[key].map(s=>`<li><button type="button" data-say="${h(s[0])}">${h(s[0])}</button></li>`).join('')}</ol>
    <div class="pr-row"><button type="button" class="pr-btn" data-walk>Next step →</button><button type="button" class="pr-btn ghost" data-walkreset>Start again</button></div></div></div>`;
  function walkPaint(el){
    const key = el.dataset.walkbox, n = +el.dataset.n, steps = ROUTES[key];
    const me = el.querySelector('[data-me]');
    const s = n ? steps[n - 1] : [null, MAP.start.x, MAP.start.y, MAP.start.turn];
    me.style.left = pct(s[1], MAP.w); me.style.top = pct(s[2], MAP.h);
    me.querySelector('svg').style.transform = `rotate(${s[3]}deg)`;
    el.querySelectorAll('.u4-stepsline li').forEach((li, i) => { li.classList.toggle('seen', i < n); li.classList.toggle('now', i === n - 1); });
    el.querySelector('[data-walk]').disabled = n >= steps.length;
  }

  /* ----- Say the way: students say it first, then show the answer ----- */
  const sayWay = w => `<div class="u4-two">${campus({on:[w.key], path:null})}
    <div class="u4-side"><p class="u4-ask">${h(`How can I get to the ${place(w.key).word}?`)}</p>
    <ol class="u4-frameline u4-q4">${w.frame.map(f=>`<li>${h(f)}</li>`).join('')}</ol>
    <ol class="u4-frameline u4-a4">${ROUTES[w.key].map(s=>`<li><button type="button" data-say="${h(s[0])}">${h(s[0])}</button></li>`).join('')}</ol>
    <div class="pr-row"><button type="button" class="pr-btn" data-reveal>Show answer</button></div></div></div>`;

  /* ----- Listen and find: hear a route, tap the place where you arrive ----- */
  const findSlide = () => `<div class="u4-two" data-findbox data-n="0">${campus({tap:true})}
    <div class="u4-side"><p class="u4-ask">Start at the Main Gate. Where do you arrive?</p>
    <p class="u4-fmsg" data-fmsg aria-live="polite">Tap Listen. Follow with your finger. Then tap the place.</p>
    <p class="u4-fscore" data-fscore></p>
    <div class="pr-row"><button type="button" class="pr-btn" data-flisten>${icon('play',{size:22})} <span data-flab>Listen</span></button><button type="button" class="pr-btn ghost" data-fnext hidden>Next →</button></div></div></div>`;
  const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* The last sentence names the place, so the listening game says "on your left" without the name. */
  const hiddenEnd = text => text.replace(/^The .+? is /, 'It’s ');
  const spoken = key => ROUTES[key].map((s, i) => ({text: i === ROUTES[key].length - 1 ? hiddenEnd(s[0]) : s[0]}));
  function findNew(el){
    let order = el._order;
    if(!order || +el.dataset.n >= FIND_ROUNDS){ order = el._order = shuffle(Object.keys(ROUTES)).slice(0, FIND_ROUNDS); el.dataset.n = 0; el.dataset.right = 0; el.dataset.miss = 0; }
    el._key = order[+el.dataset.n];
  }
  function findClear(el){
    el.querySelectorAll('.u4-pl').forEach(p => p.classList.remove('lit', 'bad'));
    el.querySelector('[data-fnext]').hidden = true;
  }
  function findClick(t, el){
    const msg = el.querySelector('[data-fmsg]'), score = el.querySelector('[data-fscore]');
    if(t.dataset.flisten !== undefined){
      if(!el._key){ findNew(el); findClear(el); }
      msg.textContent = `Route ${+el.dataset.n + 1} of ${FIND_ROUNDS}. Listen and follow.`;
      el.querySelector('[data-flab]').textContent = 'Listen again';
      speakItems(spoken(el._key)); return true;
    }
    if(t.dataset.fnext !== undefined){
      el._key = null; findClear(el);
      el.querySelector('[data-flab]').textContent = 'Listen';
      msg.textContent = 'Tap Listen.'; if(+el.dataset.n >= FIND_ROUNDS){ score.textContent = ''; }
      return true;
    }
    const k = t.dataset.pl;
    if(k === undefined) return false;
    if(!el._key){ speak(place(k).word); return true; }
    if(!el.querySelector('[data-fnext]').hidden) return true;
    if(k === el._key){
      t.classList.add('lit'); el.dataset.n = +el.dataset.n + 1;
      if(!+el.dataset.miss) el.dataset.right = +el.dataset.right + 1;
      el.dataset.miss = 0;
      msg.textContent = `Yes! The ${place(k).word}. ${ROUTES[k].map(s=>s[0]).join(' ')}`;
      score.textContent = `First try: ${el.dataset.right} of ${el.dataset.n}`;
      const next = el.querySelector('[data-fnext]'); next.hidden = false; next.textContent = +el.dataset.n >= FIND_ROUNDS ? 'Play again' : 'Next route →';
      speak(place(k).word);
    } else {
      el.dataset.miss = 1; t.classList.add('bad'); setTimeout(()=>t.classList.remove('bad'), 600);
      msg.textContent = 'Not there. Listen again.';
    }
    return true;
  }

  function build(add, W){
    const talk = TALKS[0];
    /* ===== Start: warm up, then the story ===== */
    add(0, 'My School', `<div class="pr-hero">${photo('cover')}<p class="pr-big">Unit 4: Places Around Campus and Giving Directions</p></div>`);
    add(0, 'Spot the difference', spotSlide(W), {tight:true, cls:'spot'});
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`, {tight:true});
    add(0, 'Let’s help Nok', `<p class="pr-note top">Nok is a first-year Management student. She does not know her way around campus.</p><div class="u4-scene"><img src="/assets/images/efc-u4-nok-scene.jpg" alt="Nok holds a campus map and asks another student for help"><span class="u4-name a">Nok</span><span class="u4-name b">Student</span>${GOAL_TALK.map((l,i)=>`<button type="button" class="u4-say s${i + 1} ${l.who === 'A' ? 'a' : 'b'}" data-who="${l.who === 'A' ? 'Nok' : 'Student'}" data-vsay="${l.who === 'A' ? 'A' : 'N'}|${h(l.text)}">${h(l.text)}</button>`).join('')}</div>`, {tight:true, cls:'story'});

    /* ===== 1. Places ===== */
    add(1, 'Places on campus', bridge('What places are here?') + `<div class="u4-places">${PLACES.map(p=>`<button type="button" class="pr-pic" data-zoom="${p.key}" aria-haspopup="dialog">${photo(p.key)}<span>${h(p.word)}</span></button>`).join('')}</div><p class="pr-note">Tap a photo to make it big. Say it. Do we have this place at our school?</p>`, {tight:true, cls:'places'});
    add(1, 'Match the words and photos', `${Games.columns('mm', PLACES.map(p => ({file:PIC[p.key].file, alt:PIC[p.key].alt, word:p.word})))}<div class="pr-row">${W.done('s2','We matched the words')}</div>`, {tight:true, cls:'memory u4-match'});
    add(1, 'Now you can: say the places', `<p class="pr-note top">Listen to your teacher. Answer together.</p><div class="u4-askme">${[['library','Where do you read books?'],['cafeteria','Where do you eat lunch?'],['classroom','Where do you study with your class?'],['field','Where do you play soccer?'],['parking','Where do you park your motorcycle?'],['restroom','Where do you wash your hands?'],['office','Where do you get help with papers?'],['main','What is the big building at our school?']].map(([k, q])=>`<button type="button" data-askme="${k}"><span>${h(q)}</span><b>${h(place(k).word)}</b></button>`).join('')}</div><p class="pr-note">Tap to show the answer.</p>`, {tight:true, cls:'askme'});

    /* ===== 2. Where is it? Learn the words, then ask, then check ===== */
    add(2, 'Where is it?', bridge('I know the places. Where is the library?') + `<div class="u4-two">${campus({tap:true, walker:false})}<div class="u4-side u4-locs">${LOCATION.map((l,i)=>`<button type="button" data-loc="${i}">${l.extra ? '<small>Extra</small> ' : ''}${h(l.say).replace(h(l.word), `<mark>${h(l.word)}</mark>`)}</button>`).join('')}<p class="pr-note">Tap a sentence. Look at the map.</p></div></div>`, {tight:true, cls:'maps'});
    add(2, 'Ask politely', `<div class="u4-asks">${ASK_LINES.map(l=>`<div><button type="button" class="u4-bub a" data-vsay="A|${h(l.q)}"><i>Ask</i><span>${h(l.q)}</span></button><button type="button" class="u4-bub b" data-vsay="B|${h(l.a)}"><i>Answer</i><span>${h(l.a)}</span></button></div>`).join('')}</div>${chips(POLITE)}`, {tight:true, cls:'asks'});
    add(2, 'Look and choose', `<div class="u4-two">${campus({walker:false})}<div class="u4-side">${quizGrid('wq', WHERE_QUIZ, q=>q.q, 'u4-stack')}${W.reveal()}</div></div>`, {tight:true, cls:'maps'});

    add(2, 'Now you can: ask where', `<p class="pr-note top">Listen to your teacher. Answer together.</p><div class="u4-two">${campus({walker:false, cls:'mini'})}<div class="u4-askme one">${ASK_CLASS.map((x,i)=>`<button type="button" data-askwhere="${i}"><span>${h(x.q)}</span><b>${h(x.a)}</b></button>`).join('')}</div></div>`, {tight:true, cls:'maps askme'});

    /* ===== 3. How can I get there? ===== */
    add(3, 'Two different questions', bridge('Now I know where. But how can I get there?') + `<div class="u4-twoq">${TWO_QUESTIONS.map(q=>`<div><h3>${h(q.head)}</h3>${campus({cls:'mini', walker:q.mode === 'path', on:['library'], path:q.mode === 'path' ? 'library' : null})}<button type="button" class="u4-bub a" data-vsay="A|${h(q.ask)}"><i>Nok</i><span>${h(q.ask)}</span></button><button type="button" class="u4-bub b" data-vsay="B|${h(q.answer)}"><i>Guide</i><span>${h(q.answer)}</span></button><p>${h(q.note)}</p></div>`).join('')}</div>`, {tight:true, cls:'twoq'});
    add(3, 'Direction words', `<div class="u4-words">${WORDS.map(w=>`<button type="button" data-say="${h(w.say)}">${ARROW[w.ic]}<span>${h(w.say)}</span></button>`).join('')}</div><p class="pr-note">Listen. Say it. Show it with your hand.</p>`, {tight:true, cls:'words'});
    add(3, 'Listen and show', showSlide(W), {tight:true, cls:'show'});
    add(3, 'Watch the walk: library', walkSlide('library'), {tight:true, cls:'maps'});
    add(3, 'Watch the walk: restroom', walkSlide('restroom'), {tight:true, cls:'maps'});

    /* ===== Listen: the whole conversation ===== */
    add(4, `Listen: ${talk.name}`, bridge('I ask Ben the way. Listen to us.') + `${play(`data-talk="${talk.key}"`, 'Listen')}<p class="pr-note">Listen two times. Then answer four questions.</p>`, {tight:true});
    add(4, 'Nok and Ben: questions', quizGrid(talk.key, talk.tasks, q=>q.q, 'u4-two3 u4-four') + `<div class="pr-row"><button type="button" class="pr-btn ghost" data-talk="${talk.key}">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`, {tight:true});

    add(4, 'Where or how?', `<p class="pr-note top">Nok asked two questions. Here are six answers. Which question?</p>${Games.sort('ws', SORT_ITEMS, SORT_BUCKETS, {hint:'Tap an answer. Then tap its question.', wrong:'Not that one. Try the other question.'})}<div class="pr-row">${W.done('s3','We sorted the answers')}</div>`, {tight:true, cls:'sortslide'});
    add(4, 'Now you can: give the way', ladderSlide(W, 3), {tight:true, cls:'maps ladder'});

    /* ===== 4. Practice: say it, hear it, then in pairs ===== */
    add(5, 'You say the way: classroom', bridge('Now you help me. Say the way.') + sayWay(SAY_WAY[0]), {tight:true, cls:'maps sayway'});
    add(5, 'You say the way: sports field', sayWay(SAY_WAY[1]), {tight:true, cls:'maps sayway'});
    add(5, 'Listen and find', findSlide(), {tight:true, cls:'maps'});
    add(5, 'Words to help you', `<div class="u4-cols"><div><h3>Ask</h3>${chips(['Excuse me, where is the library?', 'How can I get to the library?', 'Is it far from here?'])}</div><div><h3>Answer</h3>${chips(['Go straight.', 'It’s on your left.', 'No, it’s not far.'])}</div><div><h3>Help!</h3>${chips(SAFETY_NET)}</div></div>`, {tight:true, cls:'cols'});
    add(5, 'Secret place at Hill School', bridge('My friend is new at Hill School. Can you help too?') + `<div class="u4-two">${campus({walker:true, school:'hill'})}<div class="u4-side gap">${W.list(SECRET_STEPS)}${Games.hold('sp', SECRET_CARDS.map(c=>({label:c.label, html:`<ul class="u4-secret">${c.places.map(k=>`<li>${h(place(k).word)}</li>`).join('')}</ul>`})))}<div class="pr-row">${W.done('s4','We gave directions')}</div></div></div>`, {tight:true, cls:'maps secret'});

    /* ===== 5. Our Map (final group task). First: what a good guide sounds like. ===== */
    add(6, 'Model It: AVOID or DO THIS?', bridge('Before you guide me: be a good guide.') + `<div class="u4-mi"><div class="avoid"><h3><i>✗</i> Talk 1: AVOID</h3>${bubbles(MODEL_IT.avoid)}</div><div class="good"><h3><i>✓</i> Talk 2: DO THIS</h3>${bubbles(MODEL_IT.good)}</div></div><div class="pr-row">${W.done('s5b','I can hear the difference')}</div>`, {tight:true, cls:'mi'});
    add(6, 'Create a School Map', bridge('Now show me your school, please.') + `<div class="u4-two"><div class="u4-side">${W.list(TASK_STEPS)}</div>${campus({walker:false, cls:'mini'})}</div><p class="pr-note">This map is an example. Make your own.</p>`, {tight:true, cls:'maps'});
    add(6, 'Step 1: draw your map', `<div class="u4-two"><div class="u4-side"><h3>Your map needs:</h3>${W.checks('mapcheck', MAP_CHECK)}</div><div class="u4-side"><h3>Places</h3>${chips(PLACES.map(p=>p.word))}${W.clock(360)}</div></div>`, {tight:true, cls:'maps draw'});
    add(6, 'Step 2: practice your route', `<div class="u4-two"><div class="u4-side"><h3>Choose a place. Say the way.</h3>${chips(ROUTE_FRAMES)}</div><div class="u4-side"><p class="pr-big">Each person takes one route. Say it two times without reading.</p>${W.clock(240)}</div></div>`, {tight:true, cls:'maps'});
    add(6, 'Step 3: visitor and guide', `<div class="u4-cols"><div class="card v"><h3>Visitor</h3>${chips(VISITOR_LINES)}</div><div class="card g"><h3>Campus guide</h3>${chips(GUIDE_LINES)}</div><div>${W.list(VISIT_STEPS)}${W.clock(600)}</div></div>`, {tight:true, cls:'cols visit'});
    add(6, 'Check your guide', `<p class="pr-note top">Listen to a classmate. Tap what you hear.</p>${W.checks('peer', PEER_CHECKLIST)}<div class="pr-row">${W.done('s6','We finished our visits')}</div>`, {tight:true});

    /* ===== Reflect ===== */
    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CAN_DO, SCALE)}<p class="pr-big" data-total></p>`, {tight:true, cls:'five'});
    add(7, 'Exit ticket', `<div class="pr-exit">
        <div><p class="pr-label">1. Write one question. Ask for a place.</p>${W.field('exit.ask', 'Question', 'Excuse me, ...', 60)}
        <p class="pr-label">2. Write two directions to the library.</p><div class="pr-fields">${W.field('exit.d1', 'Direction 1', 'for example: Go straight.', 50)}${W.field('exit.d2', 'Direction 2', 'for example: Turn left.', 50)}</div></div>
        <div><p class="pr-label">${h(EXIT_CFG.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitNote" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Unit 4 quiz', `<p class="pr-note top">20 minutes. 30 questions.</p><div style="display:flex;flex-wrap:wrap;gap:32px;align-items:center;justify-content:center"><img src="/assets/images/efc-u4-quiz-qr.png" class="u4-qr" alt="QR code for the Unit 4 quiz" style="height:auto;border-radius:18px;border:3px solid #D8CFBC;background:#fff"><div class="u4-side gap" style="flex:1 1 300px;max-width:620px">${W.list(['Scan the code or tap the button.','Type your nickname and class code.','Tap 4, My School.','Finish all 30 questions.','Screenshot your result right away.','Send it to our OpenChat.'])}<div class="pr-row"><a class="pr-btn" href="https://amazing-facts-around-the-world.vercel.app/#/efc1/s/u4" target="_blank" rel="noopener">Open the quiz</a></div></div></div>`, {tight:true});
    add(7, 'Your project: My Ideal University', `<div style="display:flex;flex-wrap:wrap;gap:28px;align-items:center"><div class="u4-side gap" style="flex:1.4 1 320px"><p class="pr-label">Work with a partner. Design a university that you would love to study at!</p>${W.list(['Put 6 or more places on your map.','Add 3 or more special things to your places.','Describe 4 places.','Give your own 2 routes.','Talk for 2 to 3 minutes. Both speak.'])}<div class="pr-row"><a class="pr-btn" href="/assets/study-guide/Unit4-My-Ideal-University-Project-Guide.pdf" target="_blank" rel="noopener">Open the project guide (PDF)</a></div></div><img src="/assets/images/efc-u9/class-project.jpg" alt="Two students draw a plan together" style="flex:1 1 260px;min-width:0;max-width:100%;max-height:46vh;border-radius:18px;object-fit:cover"></div>`, {tight:true});
    add(7, 'Goodbye', `<p class="pr-huge">Thank you!</p><p class="pr-big">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket: one question, two directions, confidence, one optional note ----- */
  const exitData = () => getS('exitData', {conf:0, note:'', sent:false});
  const fv = k => ((getS('fields', {}))[k] || '').trim();
  function exitPaint(sl){
    const note = sl.querySelector('#exitNote'); if(!note) return;
    const x = exitData(), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== note) note.value = x.note;
    note.readOnly = !!x.sent;
    sl.querySelectorAll('[data-bind^="exit."]').forEach(i=>{ i.readOnly = !!x.sent; });
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = !fv('exit.ask') ? 'Write one question.' : !(fv('exit.d1') && fv('exit.d2')) ? 'Write two directions.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = !x.sent ? missing : 'Thank you! Your exit ticket is sent. See you next class!';
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl, deck){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const score = `question done | directions 2/2 | confidence ${x.conf}/5`;
    const note = x.note.trim() ? `Still hard: ${x.note.trim()}` : '';
    if(note) sendGranularRecord('Exit note', {score: note});
    markActivityComplete('exit', {score, answers: `question: ${fv('exit.ask')} | directions: ${fv('exit.d1')} ${fv('exit.d2')}`});
    deck.paint();
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  function check(){
    const done = getS('done', []);
    if(done.includes('s1')) markActivityComplete('s1', {completionStatus:'reached'});
    if(done.includes('s2')) markActivityComplete('s2', {completionStatus:'completed'});
    if(done.includes('s3') && allDone('wq', WHERE_QUIZ)) markActivityComplete('s3', {score:`Quiz ${rightCount('wq', WHERE_QUIZ)}/${WHERE_QUIZ.length}, sort ${Games.sortCount(SORT_ITEMS.map(x => x.id))}/${SORT_ITEMS.length}`});
    if(done.includes('s4')) markActivityComplete('s4', {completionStatus:'completed'});
    const t = TALKS[0];
    if(allDone(t.key, t.tasks)) markActivityComplete('s5', {score:`${rightCount(t.key, t.tasks)}/${t.tasks.length}`});
    if(done.includes('s5b')) markActivityComplete('s5b', {completionStatus:'completed'});
    if(done.includes('s6')) markActivityComplete('s6', {score:`${getS('peer', []).length}/${PEER_CHECKLIST.length} checks`});
    const can = Object.values(getS('can', {}));
    if(can.length >= CAN_DO.length) markActivityComplete('s7', {score:`${can.reduce((a,b)=>a+b,0)}/${CAN_DO.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  function click(t, slide, deck){
    if(Games.click(t, slide, deck)) return true;
    const d = t.dataset;
    if(d.zoom !== undefined){ zoomOpen(slide, d.zoom); speak(place(d.zoom).word); return true; }
    if(d.zoomclose !== undefined){ zoomClose(t.closest('dialog')); return true; }
    const find = t.closest('[data-findbox]');
    if(find && findClick(t, find)) return true;
    if(d.diff !== undefined){ spotFound(slide, [+d.diff]); speak(SPOT[+d.diff].say); return true; }
    if(d.spotall !== undefined){ spotFound(slide, SPOT.map((x,i)=>i)); return true; }
    const cmd = t.closest('[data-cmdbox]');
    if(cmd && cmdClick(t, cmd)) return true;
    const walk = t.closest('[data-walkbox]');
    if(walk && (d.walk !== undefined || d.walkreset !== undefined)){
      const steps = ROUTES[walk.dataset.walkbox];
      if(d.walkreset !== undefined){ walk.dataset.n = 0; walkPaint(walk); return true; }
      const n = Math.min(+walk.dataset.n + 1, steps.length); walk.dataset.n = n; walkPaint(walk); speak(steps[n - 1][0]); return true;
    }
    if(d.loc !== undefined){
      const l = LOCATION[+d.loc];
      slide.querySelectorAll('.u4-pl').forEach(p => p.classList.toggle('lit', l.show.includes(p.dataset.pl)));
      slide.querySelectorAll('[data-loc]').forEach(b => b.classList.toggle('on', b === t));
      speak(l.say); return true;
    }
    if(d.pl !== undefined){ speak(place(d.pl).word); return true; }
    if(d.askwhere !== undefined){
      const x = ASK_CLASS[+d.askwhere]; t.classList.add('on');
      slide.querySelectorAll('.u4-pl').forEach(el => el.classList.toggle('lit', x.show.includes(el.dataset.pl)));
      speak(x.a, VOICE[x.who]); return true;
    }
    if(d.askme !== undefined){ t.classList.add('on'); speak(place(d.askme).word); return true; }
    if(d.vsay){ const i = d.vsay.indexOf('|'); speak(d.vsay.slice(i + 1), VOICE[d.vsay.slice(0, i)]); return true; }
    if(d.talk){ const talk = TALKS.find(x=>x.key === d.talk); speakItems(talk.lines.map(l=>({text:l.text, opts:VOICE[l.who]}))); return true; }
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
    sl.querySelectorAll('[data-walkbox]').forEach(walkPaint);
    Games.paint(sl);
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u4', label:'Unit 4 slides', parts:PARTS, refreshPart:4, build, check, click, input, draw, stop: Games.stop,
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : key === 's7' ? s.title === 'Check yourself' : key === 's5b' ? s.title === 'Model It: AVOID or DO THIS?' : SECTION_PART[key] === s.part,
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching),
    startOver: () => resetCheckin()
  });
})();
