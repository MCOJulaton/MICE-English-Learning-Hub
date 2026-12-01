/* ===================== UNIT 1 SLIDES =====================
   The lesson itself. The projector, phones and iPads show these same slides
   (engine: js/lesson-slides.js). Content comes from data.js. check() below turns
   what a checked-in student does into the progress records (app.js sends them). */
(function(){
  'use strict';
  const PARTS = ['Start','Warm-up','Words','Listen','Build','Cards','Meet','Show'];
  const BLANKS = {from:'hometowns', study:'majors', like:'hobbies'};

  const h = s => esc(s);
  const img = (file, alt) => `<img src="${IMG + file}" alt="${h(alt || '')}">`;
  const say = (text, label) => `<button type="button" class="pr-btn ghost" data-say="${h(text)}">${icon('headphones',{size:22})} ${h(label || 'Hear it')}</button>`;
  const chips = items => `<div class="pr-chips">${items.map(a=>`<button type="button" class="pr-chip" data-say="${h(a)}">${h(a)}</button>`).join('')}</div>`;
  const guideLines = mode => mode === 'hide' ? '<p class="pr-hidden">No words. You can do it!</p>'
    : `<div class="pr-talk">${CONVERSATION.map(l=>`<div class="pr-line ${l.who==='B' ? 'b' : l.who==='A' ? 'a' : 'both'}"><b>${l.who}</b><span>${h(mode==='keys' ? l.key : l.say)}</span></div>`).join('')}</div>`;
  const picGrid = (items, attr, key = 'say') => `<div class="pr-grid n${items.length}">${items.map(it=>`<button type="button" class="pr-pic" data-say="${h(it[key])}" ${attr ? attr(it) : ''}>${img(it.img)}<span>${h(it.word)}</span></button>`).join('')}</div>`;

  /* This person's own introduction, from the words chosen on the Build slides. */
  function mine(){
    const f = getS('fields', {});
    return {greet: f['mine.greet'] || 'morning', name: f['mine.name'] || Progress.firstName || '', from: f['mine.from'] || '', study: f['mine.study'] || '', like: f['mine.like'] || ''};
  }
  function mySentences(){
    const m = mine(), b = '___';
    return [`Hello! Good ${m.greet}!`, `My name is ${m.name || b}.`, `I am from ${m.from || b}.`, `I study ${m.study || b}.`, `In my free time, I like ${m.like || b}.`, 'Nice to meet you!'];
  }

  /* "Hear it" for that introduction, in the recorded voice. A word with no recording (a name, or a
     typed word) is not read: the voice says the start of the sentence and waits for the student. */
  function myRecording(){
    const m = mine();
    const line = (start, word) => word && window.EfcVoice && EfcVoice.find(`${start} ${word}.`) ? [`${start} ${word}.`] : [`${start}...`, '...'];
    return ['Hello!', `Good ${m.greet}!`, ...line('My name is', m.name), ...line('I am from', m.from), ...line('I study', m.study),
      ...line('In my free time, I like', m.like), 'Nice to meet you!'].map(text => ({text}));
  }

  /* ----- Part 1: two warm-ups in the same seven slides (3 to 9) -----
     The two buttons on slide 3 choose the game. Each device chooses for itself,
     like every other tap. The choice stays in this browser tab only. */
  const WARM_KEY = 'efc_u1_warm';
  let warm = null;
  function warmChoice(){
    if(warm) return warm;
    try{ warm = sessionStorage.getItem(WARM_KEY); }catch(e){}
    return (warm = warm === 'feud' ? 'feud' : 'match');
  }
  const warmPick = () => `<div class="u1-warm" role="group" aria-label="Choose one warm-up"><span>Choose one:</span>${[['match','A: Conversation Match'],['feud','B: English Feud']].map(([id,label])=>`<button type="button" class="pr-btn ghost${warmChoice()===id ? ' on' : ''}" data-warm="${id}" aria-pressed="${warmChoice()===id}">${label}</button>`).join('')}</div>`;

  function matchSlides(add, W){
    const cards = `<div class="cm-demo">${MATCH.example.map(c=>`<button type="button" class="cm-card ${c.card.toLowerCase()}" data-say="${h(c.say)}"><b>Card ${c.card}</b><span>${h(c.say)}</span></button>`).join('')}</div>`;
    const end = W.done('s1','We played the game');
    add(1, MATCH.name, `${warmPick()}${stage(`<p class="cm-kicker">Warm-up 1</p><div class="feud-logo cm-logo"><span>Find your conversation</span><span>Match!</span></div><p class="feud-tag">${h(MATCH.tagline)}</p><div class="feud-lights"><span class="cm-chip a">Card A: ask or say hello</span><span class="cm-chip b">Card B: answer</span></div>`)}`, {cls:'cm cm-title'});
    add(1, 'Step 1: Read your card', `${W.list(MATCH.cardSteps)}${cards}<p class="pr-note">A starts. B answers.</p>`, {cls:'cm'});
    add(1, 'Step 2: Find your match', `${W.list(MATCH.findSteps)}<p class="cm-star"><b aria-hidden="true">★</b> ${h(MATCH.trio)}</p>`, {cls:'cm', tight:true});
    add(1, 'Find your match!', `${stage(`<div class="cm-lines"><p><b class="a">A</b> Say your words.</p><p><b class="b">B</b> Answer.</p><p class="cm-yes">“Yes! We match!”</p></div>`)}<div class="pr-chips"><button type="button" class="pr-chip" data-say="Hello!">Hello!</button><button type="button" class="pr-chip" data-say="Sorry? Can you say that again?">Sorry? Can you say that again?</button></div>${W.clock(MATCH.findSeconds)}`, {cls:'cm', tight:true});
    add(1, 'Step 3: Practice together', `${W.list(MATCH.practiceSteps)}${W.clock(MATCH.practiceSeconds)}`, {cls:'cm', tight:true});
    add(1, 'Show the class', `${W.list(MATCH.showSteps)}${stage('<p class="cm-big">Listen. Then repeat!</p>')}`, {cls:'cm'});
    add(1, 'Great talking!', `${W.list(MATCH.endSteps)}${stage('<p class="cm-big">You found your match!</p>')}<div class="pr-row">${end}</div>`, {cls:'cm'});
  }

  /* ----- Optional Warm-up 2: English Feud, a game show with a live scoreboard -----
     Letters and scores stay in this browser tab only. Nothing is sent. */
  const FEUD_KEY = 'efc_u1_feud';
  const feudNew = () => ({letters:Array(FEUD.teams).fill(''), scores:Array(FEUD.teams).fill(0), log:Array.from({length:FEUD.teams}, ()=>[]), team:0, pick:0, turns:9});
  let feud = null, sound = null, turnClock = null;
  function feudLoad(){
    if(feud) return;
    try{ const s = JSON.parse(sessionStorage.getItem(FEUD_KEY)); if(s && s.scores && s.scores.length === FEUD.teams) feud = s; }catch(e){}
    feud = feud || feudNew();
  }
  function feudSave(){ try{ sessionStorage.setItem(FEUD_KEY, JSON.stringify(feud)); }catch(e){} }
  function tone(freqs, len, type){
    try{
      sound = sound || new (window.AudioContext || window.webkitAudioContext)();
      sound.resume();
      freqs.forEach((f,i)=>{ const o = sound.createOscillator(), g = sound.createGain(), at = sound.currentTime + i * len;
        o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.18, at); g.gain.exponentialRampToValueAtTime(.001, at + len * 1.6);
        o.connect(g).connect(sound.destination); o.start(at); o.stop(at + len * 1.7); });
    }catch(e){}
  }
  const teams = () => Array.from({length:FEUD.teams}, (_,i)=>i);
  const stage = body => `<div class="feud-stage">${body}</div>`;
  const logo = `<div class="feud-logo"><span>English</span><span>Feud</span></div>`;
  function feudSlides(add, W){
    add(1, 'Optional Warm-up 2: English Feud', warmPick() + stage(`<p class="cm-kicker">Optional Warm-up 2</p>${logo}<p class="feud-tag">${h(FEUD.tagline)}</p><div class="feud-lights">${teams().map(i=>`<span class="feud-team t${i}">Team ${i+1}</span>`).join('')}</div>`), {cls:'feud feud-title'});
    add(1, 'Step 1: Make 5 teams', `${W.list(FEUD.teamSteps)}<div class="feud-areas">${teams().map(i=>`<div class="feud-area t${i}"><b>Team ${i+1}</b></div>`).join('')}</div>`, {cls:'feud'});
    add(1, 'Step 2: Pick a mystery letter', `${W.list(FEUD.letterSteps)}${stage(`<div class="feud-picks">${teams().map(i=>`<button type="button" class="feud-pick t${i}" data-fpick="${i}"><b>Team ${i+1}</b><span data-letter="${i}">?</span></button>`).join('')}</div><div class="feud-letters" aria-label="Letters">${FEUD.letters.map(l=>`<button type="button" class="feud-letter" data-fletter="${l}">${l}</button>`).join('')}</div>`)}<p class="feud-help">Tap a team. Then tap the letter on its card.</p>`, {cls:'feud'});
    add(1, 'Step 3: Think with your team', `<div class="feud-two">${W.list(FEUD.thinkSteps)}<div class="feud-topics"><b>Word topics</b>${FEUD.topics.map(x=>`<span>${h(x)}</span>`).join('')}</div></div>${stage(`<div class="feud-picks small">${teams().map(i=>`<div class="feud-pick t${i}"><b>Team ${i+1}</b><span data-letter="${i}">?</span></div>`).join('')}</div>`)}<div class="pr-tools">${W.clock(90)}<button type="button" class="pr-btn ghost" data-secs="60">60 seconds</button><button type="button" class="pr-btn ghost" data-secs="90">90 seconds</button></div>`, {cls:'feud'});
    add(1, 'Step 4: The word battle', `${W.list(FEUD.battleSteps)}<div class="feud-example"><b>Team 1 has ${h(FEUD.example.letter)}:</b>${FEUD.example.words.map(w=>`<button type="button" class="pr-chip" data-say="${h(w)}">${h(w)}!</button>`).join('')}</div>`, {cls:'feud'});
    add(1, 'Word battle!', `<div class="feud-tabs">${teams().map(i=>`<button type="button" class="feud-tab t${i}" data-fteam="${i}">Team ${i+1} <b data-letter="${i}">?</b></button>`).join('')}</div>${stage(`<div class="feud-battle">
        <div class="feud-card" data-bcard><b data-bname>Team 1</b><span data-bletter>?</span></div>
        <div class="feud-clock"><span data-bclock>${FEUD.turnSeconds}</span><small>seconds</small></div>
        <div class="feud-score"><span data-bscore>0</span><small>points</small></div></div>
        <p class="feud-status" data-bstatus aria-live="polite"></p>`)}
      <div class="feud-actions"><button type="button" class="pr-btn ghost" data-f="clock">Start clock</button><button type="button" class="pr-btn feud-yes" data-f="yes">✓ Correct +1</button><button type="button" class="pr-btn feud-no" data-f="no">✕ No point</button><button type="button" class="pr-btn ghost" data-f="undo">Undo</button><button type="button" class="pr-btn ghost" data-f="nextteam">Next team</button></div>
      <div class="feud-turns">Turns for each team: <button type="button" class="pr-btn ghost" data-f="less" aria-label="One turn less">−</button><b data-bturns>9</b><button type="button" class="pr-btn ghost" data-f="more" aria-label="One turn more">+</button></div>`, {cls:'feud'});
    add(1, 'Scoreboard', `${stage(`<div class="feud-board">${teams().map(i=>`<div class="feud-col t${i}" data-col="${i}"><b>Team ${i+1}</b><em data-letter="${i}">?</em><span data-score="${i}">0</span><div><button type="button" data-fadj="${i}" data-d="-1" aria-label="Team ${i+1}, one point less">−</button><button type="button" data-fadj="${i}" data-d="1" aria-label="Team ${i+1}, one point more">+</button></div></div>`).join('')}</div><p class="feud-winner" data-winner aria-live="polite"></p>`)}
      <div class="feud-actions"><button type="button" class="pr-btn" data-f="winner">Show the winner</button><button type="button" class="pr-btn ghost" data-f="reset">New game</button>${W.done('s1','We played the game')}</div>`, {cls:'feud'});
  }
  function feudPaint(sl){
    if(!sl.classList.contains('feud')) return;
    feudLoad();
    sl.querySelectorAll('[data-letter]').forEach(e=>{ e.textContent = feud.letters[+e.dataset.letter] || '?'; });
    sl.querySelectorAll('[data-fpick]').forEach(b=>{ const on = +b.dataset.fpick === feud.pick; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    sl.querySelectorAll('[data-fletter]').forEach(b=>{ const owner = feud.letters.indexOf(b.dataset.fletter); b.disabled = owner >= 0 && owner !== feud.pick; b.classList.toggle('on', owner === feud.pick); b.classList.toggle('used', owner >= 0); });
    const t = feud.team, card = sl.querySelector('[data-bcard]');
    if(card){
      const used = feud.log[t].length, done = used >= feud.turns;
      card.className = `feud-card t${t}`;
      sl.querySelector('[data-bname]').textContent = `Team ${t+1}`;
      sl.querySelector('[data-bletter]').textContent = feud.letters[t] || '?';
      sl.querySelector('[data-bscore]').textContent = feud.scores[t];
      sl.querySelector('[data-bturns]').textContent = feud.turns;
      sl.querySelector('[data-bstatus]').textContent = done ? `All turns are done. Team ${t+1} has ${feud.scores[t]} ${feud.scores[t]===1 ? 'point' : 'points'}.` : `Turn ${used+1} of ${feud.turns}`;
      sl.querySelectorAll('[data-fteam]').forEach(b=>{ const on = +b.dataset.fteam === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      sl.querySelector('[data-f="yes"]').disabled = done;
      sl.querySelector('[data-f="no"]').disabled = done;
      sl.querySelector('[data-f="clock"]').disabled = done;
      sl.querySelector('[data-f="undo"]').disabled = !used;
    }
    sl.querySelectorAll('[data-score]').forEach(e=>{ e.textContent = feud.scores[+e.dataset.score]; });
  }
  function feudStopClock(){
    if(turnClock){ clearInterval(turnClock); turnClock = null; }
    const box = document.querySelector('.pr .feud-clock'); if(!box) return;
    box.classList.remove('over','running'); box.querySelector('span').textContent = FEUD.turnSeconds;
    document.querySelector('.pr [data-f="clock"]').textContent = 'Start clock';
  }
  function feudStartClock(){
    feudStopClock();
    const box = document.querySelector('.pr .feud-clock'), out = box.querySelector('span'), button = document.querySelector('.pr [data-f="clock"]');
    let left = FEUD.turnSeconds; box.classList.add('running');
    button.textContent = 'Stop clock';
    turnClock = setInterval(()=>{
      left--; out.textContent = Math.max(left,0);
      if(left <= 0){ clearInterval(turnClock); turnClock = null; box.classList.remove('running'); box.classList.add('over'); button.textContent = 'Start clock'; tone([160,130], .22, 'sawtooth'); }
    }, 1000);
  }
  function feudClick(t, slide){
    const d = t.dataset;
    if(d.fpick === undefined && d.fletter === undefined && d.fteam === undefined && d.fadj === undefined && !d.f) return false;
    feudLoad();
    const clearWinner = () => { const w = slide.querySelector('[data-winner]'); if(!w) return; w.textContent = ''; slide.querySelectorAll('.feud-col').forEach(c=>c.classList.remove('win')); };
    if(d.fpick !== undefined) feud.pick = +d.fpick;
    if(d.fletter !== undefined){
      if(feud.letters[feud.pick] === d.fletter) feud.letters[feud.pick] = '';
      else { feud.letters[feud.pick] = d.fletter; tone([660,880], .1);
        const next = teams().map(k=>(feud.pick + 1 + k) % FEUD.teams).find(k=>!feud.letters[k]); if(next !== undefined) feud.pick = next; }
    }
    if(d.fteam !== undefined){ feud.team = +d.fteam; feudStopClock(); }
    if(d.fadj !== undefined){ const i = +d.fadj; feud.scores[i] = Math.max(0, feud.scores[i] + +d.d); clearWinner(); }
    const i = feud.team;
    if(d.f === 'clock'){ if(turnClock) feudStopClock(); else feudStartClock(); }
    if(d.f === 'yes' || d.f === 'no'){
      const ok = d.f === 'yes';
      if(feud.log[i].length < feud.turns){ feud.log[i].push(ok ? 1 : 0); if(ok) feud.scores[i]++; tone(ok ? [784,1175] : [220], ok ? .1 : .25, ok ? 'triangle' : 'square'); }
      if(feud.log[i].length < feud.turns) feudStartClock(); else feudStopClock();
    }
    if(d.f === 'undo' && feud.log[i].length){ if(feud.log[i].pop()) feud.scores[i] = Math.max(0, feud.scores[i] - 1); feudStopClock(); }
    if(d.f === 'nextteam'){ feud.team = (i + 1) % FEUD.teams; feudStopClock(); }
    if(d.f === 'less') feud.turns = Math.max(1, feud.turns - 1);
    if(d.f === 'more') feud.turns = Math.min(20, feud.turns + 1);
    if(d.f === 'winner'){
      clearWinner();
      const best = Math.max(...feud.scores), who = teams().filter(k=>feud.scores[k] === best);
      const names = who.map(k=>`Team ${k+1}`);
      slide.querySelector('[data-winner]').textContent = !best ? 'No points yet.' : who.length === 1 ? `${names[0]} wins!` : `It is a tie! ${names.slice(0,-1).join(', ')} and ${names[names.length-1]}`;
      if(best){ who.forEach(k=>slide.querySelector(`[data-col="${k}"]`).classList.add('win')); tone([523,659,784,1047], .13); }
    }
    if(d.f === 'reset'){
      if(t.dataset.sure){ feud = feudNew(); delete t.dataset.sure; t.textContent = 'New game'; clearWinner(); }
      else { t.dataset.sure = '1'; t.textContent = 'Tap again to clear all scores'; }
    }
    feudSave(); feudPaint(slide);
    return true;
  }

  function build(add, W){
    add(0, 'Hello! Nice to meet you.', `<div class="pr-hero">${img('efc-u1-cover.jpg','Students waving hello')}<p class="pr-big">Unit 1: Greetings and self-introductions</p></div>`);
    add(0, 'Today you can', `${W.list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`);

    (warmChoice() === 'feud' ? feudSlides : matchSlides)(add, W);

    VOCAB.forEach(v => add(2, v.title, `${picGrid(v.items, ()=>`data-vocab="${v.key}"`)}<div class="pr-row"><button type="button" class="pr-btn ghost" data-words>Hide words</button></div><p class="pr-said" data-said>Tap a picture.</p>`));
    add(2, 'Partner game: Point & Say', W.list(POINT_AND_SAY.steps) + W.clock(180));
    add(2, 'How are you?', `<p class="pr-huge">${h(HOW_ARE_YOU.ask)}</p><div class="pr-row">${say(HOW_ARE_YOU.ask)}</div>${chips(HOW_ARE_YOU.answers)}<p class="pr-big">${h(HOW_ARE_YOU.back)}</p>`);

    add(3, 'Meet My Friend', `<div class="pr-hero small">${img(ART+'meet.svg','A handshake')}</div><p class="pr-big">${h(MEET_FRIEND.intro)}</p>${W.list(['Listen 1: Who are they?','Listen 2: Find the answers.'])}`);
    add(3, 'Listen two times', `<button type="button" class="pr-play" data-audio="${MEET_FRIEND.audio}">${icon('play',{size:44})}<span>Play</span></button><p class="pr-big" data-count>Listened 0 times</p><ol class="pr-steps">${MEET_FRIEND.questions.map(q=>`<li>${h(q.q)}</li>`).join('')}</ol>`);
    MEET_FRIEND.questions.forEach((q,i) => add(3, `Question ${i+1}`, `<p class="pr-big">${h(q.q)}</p>${W.choices(`mf${i}`, q.options.map(h), q.correct)}<div class="pr-row"><button type="button" class="pr-btn ghost" data-audio="${MEET_FRIEND.audio}">${icon('play',{size:22})} Listen again</button><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`));
    add(3, 'Read and listen', `<p class="pr-big" data-myscore></p><div class="pr-script" data-script hidden>${MEET_FRIEND.lines.map(l=>`<p><b>${h(l.who)}:</b> ${h(l.say)}</p>`).join('')}</div><div class="pr-row"><button type="button" class="pr-btn" data-audio="${MEET_FRIEND.audio}">${icon('play',{size:22})} Play again</button></div>`);
    WHO_TALKING.forEach((r,i) => add(3, `Who’s talking? ${i+1}`, `<div class="pr-row"><button type="button" class="pr-btn" data-audio="${r.audio}" data-fallback="${h(r.say)}">${icon('headphones',{size:22})} Listen</button></div>${W.choices(`wt${i}`, r.options.map(o=>`<strong>${h(o.name)}</strong>${o.from ? '<br>From: '+h(o.from) : ''}${o.study ? '<br>Studies: '+h(o.study) : ''}${o.fact ? '<br>'+h(o.fact) : ''}`), r.correct)}${W.reveal()}<p class="pr-said pr-after">${h(r.say)}</p>`));

    add(4, 'Listen and repeat', `<div class="pr-frames">${MODEL_INTRO.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`);
    add(4, 'Build your introduction', `<div class="pr-frames">${FRAMES.map((f,i)=>`<button type="button" class="pr-frame" data-say="${h(f.say)}"><b>${i+1}</b><span>${h(f.frame)}</span></button>`).join('')}</div><div class="pr-row pr-mine">${FRAMES[0].choices.map(c=>`<button type="button" class="pr-btn ghost" data-greet="${h(c)}">${h(c)}</button>`).join('')}${W.field('mine.name', 'My name is', 'Type your name')}</div>`, {tight:true});
    [['from','I am from ___.'], ['study','I study ___.'], ['like','In my free time, I like ___.']].forEach(([key, title]) => {
      const v = VOCAB.find(x=>x.key===BLANKS[key]);
      add(4, title, `${picGrid(v.items, it=>`data-word="${key}" data-val="${h(it.word)}"`, 'frame')}<div class="pr-row pr-mine">${W.field(`mine.${key}`, 'My word', 'Tap a picture or type')}</div>`);
    });
    add(4, 'Your turn', `<p class="pr-big">Say it to your partner two times.</p><div class="pr-two mycard"><ol class="pr-mycard" data-mycard></ol><div><div class="pr-row"><button type="button" class="pr-btn ghost" data-hearmine>${icon('headphones',{size:22})} Hear it</button></div>${W.clock(420)}</div></div>`, {tight:true});
    add(4, 'Key words only', `<div class="pr-keys">${KEYWORDS.map(k=>`<span>${h(k)}</span>`).join('')}</div>${W.clock(120)}`);
    add(4, 'Try with no paper', `<p class="pr-huge">Say it to your partner.</p><p class="pr-note">It is OK to look if you need help.</p>${W.clock(60)}<div class="pr-row">${W.done('s4','I said it to my partner')}</div>`);
    add(4, 'Challenge', `<p class="pr-huge">${h(BECAUSE.frame)}</p>${chips(BECAUSE.words)}<div class="pr-row">${say(BECAUSE.say)}</div><p class="pr-note">Optional</p>`);

    add(5, 'Card Challenge', W.list(CARD_GAME.steps) + `<p class="pr-note">${h(CARD_GAME.checker)}</p>`, {tight:true});
    const order = [3,5,1,4,0,2];
    add(5, 'Watch first: put the cards in order', `<div class="pr-seq-head">${img(CARD_GAME.practice.face,'Mina')}<ol class="pr-seq" data-seq></ol></div><div class="pr-cards">${order.map((i,n)=>`<button type="button" class="u1-colorcard c${n}" data-card="${i}">${h(CARD_GAME.practice.lines[i])}</button>`).join('')}</div>`);
    add(5, 'Play!', `${chips(CARD_GAME.helpers)}${W.clock(480)}<div class="pr-row">${W.done('s5','We played the card game')}</div>`);

    add(6, 'Meet Your Classmates', W.list(MEET.steps));
    add(6, 'Watch and listen', `${guideLines('all')}<div class="pr-row">${say(CONVERSATION.map(l=>l.say.replace(/___/g,'blank')).join(' '), 'Hear it')}</div>`, {tight:true});
    add(6, 'Meet 4 classmates', `<div data-view="talk" data-guidebox>${guideLines('all')}</div>
      <div class="pr-notes" data-view="notes" hidden><div class="head"><b></b>${PARTNER_FIELDS.map(f=>`<span>${h(f.label)}</span>`).join('')}</div>${[0,1,2,3].map(n=>`<div><b>${n+1}</b>${PARTNER_FIELDS.map(f=>`<input type="text" data-bind="met.${n}.${f.key}" aria-label="Classmate ${n+1}: ${h(f.label)}" placeholder="${h(f.label)}" maxlength="30" autocomplete="off">`).join('')}</div>`).join('')}</div>
      <div class="pr-tools"><div class="pr-row"><button type="button" class="pr-btn ghost" data-guide="all">All words</button><button type="button" class="pr-btn ghost" data-guide="keys">Key words</button><button type="button" class="pr-btn ghost" data-guide="hide">Hide</button><button type="button" class="pr-btn ghost" data-guide="notes">My notes</button></div>${W.clock(720)}</div>`, {tight:true});
    add(6, 'Can you say more?', W.list(MEET.more) + '<p class="pr-note">Optional</p>');
    add(6, 'Introduce yourself to your group', `${W.tabs([['steps','Steps'], ['keys','My key words'], ['check','Partner checklist']])}
      <div data-view="steps">${W.list(INTRODUCE_SELF.steps)}<div class="pr-keys">${SELF_KEYWORDS.map(k=>`<span>${h(k.label)}</span>`).join('')}</div></div>
      <div data-view="keys" class="pr-fields" hidden>${SELF_KEYWORDS.map(k=>W.field(`key.${k.key}`, k.label, k.ph)).join('')}</div>
      <div data-view="check" hidden><p class="pr-big">A classmate listens. Check what you did.</p>${W.checks('peer', CRITERIA)}</div>
      <div class="pr-tools">${W.clock(480)}<div class="pr-row">${W.done('s6','We finished the task')}</div></div>`, {tight:true});

    add(7, 'Check yourself', `<p class="pr-note top">Be honest. Choose one for each sentence.</p>${W.rate('can', CRITERIA, SCALE)}<p class="pr-big" data-total></p>`, {tight:true});
    add(7, 'Exit ticket', `<p class="pr-note top">${h(EXIT_WRITE.steps)}</p><div class="pr-exit">
        <div><textarea id="exitText" rows="6" maxlength="600" placeholder="Hello! ..." aria-label="My introduction" spellcheck="false"></textarea><ul class="pr-parts" id="exitParts">${EXIT_WRITE.parts.map(p=>`<li>${h(p.label)}</li>`).join('')}</ul><p class="pr-small">${h(EXIT_WRITE.checkNote)}</p></div>
        <div><p class="pr-label">${h(EXIT_WRITE.outcome)}<br>How confident are you?</p><div class="pr-conf">${[1,2,3,4,5].map(n=>`<button type="button" data-conf="${n}" aria-pressed="false" aria-label="Confidence ${n} of 5">${n}</button>`).join('')}</div><div class="pr-scale"><span>Not confident</span><span>Very confident</span></div>
          <label class="pr-field wide"><span>One thing that is still hard (optional)</span><input type="text" id="exitHard" maxlength="80" autocomplete="off"></label>
          <button type="button" class="pr-btn" data-send>Send my exit ticket →</button><p class="pr-msg" data-why aria-live="polite"></p></div>
      </div>`, {tight:true, cls:'exit'});
    add(7, 'Nice to meet you!', `<div class="pr-hero small">${img(ART+'goodbye.svg','Waving goodbye')}</div><p class="pr-huge">See you next class!</p><p class="pr-note" data-endnote></p>`);
  }

  /* ----- Exit ticket ----- */
  const exitData = () => getS('exitData', {text:'', conf:0, hard:'', sent:false});
  const wordCount = x => (x.text.trim().match(/\S+/g) || []).length;
  const partsFound = x => EXIT_WRITE.parts.map(p => p.find.test(x.text));
  function exitPaint(sl){
    const text = sl.querySelector('#exitText'); if(!text) return;
    const x = exitData(), hard = sl.querySelector('#exitHard'), send = sl.querySelector('[data-send]'), why = sl.querySelector('[data-why]');
    if(document.activeElement !== text) text.value = x.text;
    if(document.activeElement !== hard) hard.value = x.hard;
    text.readOnly = hard.readOnly = !!x.sent;
    const found = partsFound(x);
    sl.querySelectorAll('#exitParts li').forEach((li,i)=> li.classList.toggle('ok', found[i]));
    sl.querySelectorAll('[data-conf]').forEach(b=>{ const on = x.conf === +b.dataset.conf; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.disabled = !!x.sent; });
    const missing = wordCount(x) < EXIT_WRITE.minWords ? 'Write 5 sentences or more.' : !x.conf ? 'Choose a number from 1 to 5.' : !Progress.studentId ? 'Check in first. Tap "Check in" below.' : '';
    send.disabled = x.sent || !!missing;
    why.textContent = x.sent ? 'Thank you! Your exit ticket is sent.' : missing;
    why.classList.toggle('good', !!x.sent);
  }
  function exitSend(sl){
    const x = exitData(); if(x.sent || !Progress.studentId) return;
    x.sent = true; setS('exitData', x);
    const n = partsFound(x).filter(Boolean).length;
    const writing = x.text.trim() + (x.hard.trim() ? ` | Still hard: ${x.hard.trim()}` : '');
    /* The progress Sheet keeps the score column, so the writing goes there in its own record for the teacher to read. */
    sendGranularRecord('Exit writing', {score: writing});
    markActivityComplete('exit', {score:`Word check ${n}/${EXIT_WRITE.parts.length} | confidence ${x.conf}/5`, answers: writing});
    exitPaint(sl);
  }

  /* ----- What counts as finished ----- */
  const rightCount = (prefix, list) => list.filter((q,i)=>{ const a = LessonSlides.answer(prefix + i); return a.done && a.v === q.correct; }).length;
  const allDone = (prefix, list) => list.every((q,i)=> LessonSlides.answer(prefix + i).done);
  function check(){
    const done = getS('done', []), f = getS('fields', {});
    ['s1','s4','s5'].forEach(k=>{ if(done.includes(k)) markActivityComplete(k, {completionStatus:'completed'}); });
    const seen = getS('vocabSeen', []);
    if(seen.length >= VOCAB.length) markActivityComplete('s2', {score:`${seen.length}/${VOCAB.length}`});
    if(allDone('mf', MEET_FRIEND.questions) && allDone('wt', WHO_TALKING)){
      markActivityComplete('s3', {score:`Friend ${rightCount('mf', MEET_FRIEND.questions)}/${MEET_FRIEND.questions.length} | Talking ${rightCount('wt', WHO_TALKING)}/${WHO_TALKING.length}`});
    }
    if(done.includes('s6')){
      /* Only the number of classmates is recorded, never their names. */
      const has = k => (f[k] || '').trim();
      const met = [0,1,2,3].filter(n => has(`met.${n}.name`) && (has(`met.${n}.from`) || has(`met.${n}.study`))).length;
      markActivityComplete('s6', {score:`Classmates ${met}/4 | Checklist ${getS('peer', []).length}/${CRITERIA.length}`});
    }
    const can = Object.values(getS('can', {}));
    if(can.length >= CRITERIA.length) markActivityComplete('s7', {score:`${can.reduce((a,b)=>a+b,0)}/${CRITERIA.length*3}`});
  }

  /* ----- Taps that only this unit has ----- */
  let seq = 0;
  function click(t, slide, deck){
    const d = t.dataset;
    if(d.warm){
      if(d.warm !== warmChoice()){ warm = d.warm; try{ sessionStorage.setItem(WARM_KEY, warm); }catch(e){} deck.rebuild(); }
      return true;
    }
    if(feudClick(t, slide)) return true;
    if(d.done !== undefined) return false;
    if(d.vocab){ const seen = new Set(getS('vocabSeen', [])); seen.add(d.vocab); setS('vocabSeen', [...seen]); check(); return false; }
    if(d.word){ const f = getS('fields', {}); f[`mine.${d.word}`] = d.val; setS('fields', f); deck.paint(); return false; }
    if(d.greet){ const f = getS('fields', {}); f['mine.greet'] = d.greet; setS('fields', f); deck.paint(); speak(`Good ${d.greet}!`); return true; }
    if(d.hearmine !== undefined){ speakItems(myRecording()); return true; }
    if(d.words !== undefined){
      const g = slide.querySelector('.pr-grid'); const hidden = g.classList.toggle('hide-words');
      t.textContent = hidden ? 'Show words' : 'Hide words';
      g.querySelectorAll('.open').forEach(x=>x.classList.remove('open'));
      const said = slide.querySelector('[data-said]'); if(said) said.textContent = hidden ? 'Point. Your partner says the words.' : 'Tap a picture.';
      return true;
    }
    if(d.guide){
      const notes = d.guide === 'notes';
      slide.querySelector('[data-view="notes"]').hidden = !notes;
      const box = slide.querySelector('[data-guidebox]'); box.hidden = notes;
      if(!notes) box.innerHTML = guideLines(d.guide);
      slide.querySelectorAll('[data-guide]').forEach(b=> b.classList.toggle('on', b === t));
      return true;
    }
    if(d.card !== undefined){
      const list = slide.querySelector('[data-seq]'), lines = CARD_GAME.practice.lines;
      if(+d.card === seq){ list.insertAdjacentHTML('beforeend', `<li>${h(lines[seq])}</li>`); t.disabled = true; speak(lines[seq]); seq++; }
      else { t.classList.add('no'); setTimeout(()=>t.classList.remove('no'), 600); }
      return true;
    }
    if(d.conf){ const x = exitData(); if(!x.sent){ x.conf = +d.conf; setS('exitData', x); exitPaint(slide); } return true; }
    if(d.send !== undefined){ exitSend(slide); return true; }
    return false;
  }
  function input(el, slide){
    if(el.id !== 'exitText' && el.id !== 'exitHard') return;
    const x = exitData(); if(x.sent) return;
    if(el.id === 'exitText') x.text = el.value; else x.hard = el.value;
    setS('exitData', x); exitPaint(slide);
  }

  /* Called every time a slide is shown or something on it changes. */
  function draw(sl){
    feudPaint(sl);
    seq = sl.querySelector('[data-seq]') ? sl.querySelector('[data-seq]').children.length : 0;
    const m = mine();
    sl.querySelectorAll('[data-word]').forEach(b=> b.classList.toggle('sel', m[b.dataset.word] === b.dataset.val));
    sl.querySelectorAll('[data-greet]').forEach(b=> b.classList.toggle('on', m.greet === b.dataset.greet));
    const name = sl.querySelector('[data-bind="mine.name"]'); if(name && document.activeElement !== name) name.value = m.name;
    const card = sl.querySelector('[data-mycard]'); if(card) card.innerHTML = mySentences().map(s=>`<li>${h(s)}</li>`).join('');
    const script = sl.querySelector('[data-script]');
    if(script){
      const ready = allDone('mf', MEET_FRIEND.questions);
      script.hidden = !ready;
      sl.querySelector('[data-myscore]').textContent = ready ? `Your score: ${rightCount('mf', MEET_FRIEND.questions)} / ${MEET_FRIEND.questions.length}` : `Answer the ${MEET_FRIEND.questions.length} questions first.`;
    }
    const total = sl.querySelector('[data-total]');
    if(total){ const v = Object.values(getS('can', {})); total.textContent = v.length ? `Your score: ${v.reduce((a,b)=>a+b,0)} / ${CRITERIA.length*3}` : ''; }
    exitPaint(sl);
  }

  window.Deck = LessonSlides.create({
    key:'efc_u1', label:'Unit 1 slides', parts:PARTS, refreshPart:3, build, check, click, input, draw,
    stop: ()=>{ if(turnClock){ clearInterval(turnClock); turnClock = null; } },
    sectionSlide: (key, s) => key === 'exit' ? s.title === 'Exit ticket' : /^s\d$/.test(key) && s.part === +key.slice(1),
    end: sl => finishLesson(sl.querySelector('[data-endnote]')),
    hasExtras: part => !!EXTRAS[part],
    openExtras: part => showExtras(part),
    askCheckin: switching => askCheckin(switching)
  });
})();
