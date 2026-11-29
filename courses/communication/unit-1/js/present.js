/* ===================== CLASSROOM SLIDES (presentation mode) =====================
   A full screen, one idea per screen view of Unit 1 for the projector. It uses
   the same content as the student lesson (data.js). It never asks for a check-in
   and never records or sends anything. Open it with any [data-present] button or
   with ?present=1 on the address. Keys: right/left arrows, space, Page Up/Down
   (presentation clickers), Home, End, F for full screen, Escape to close. */
(function(){
  'use strict';
  const PARTS = ['Start','Warm-up','Words','Listen','Build','Cards','Meet','Show'];
  let slides = null, index = 0, root = null, timer = null, audio = null, opener = null;

  const h = s => esc(s);
  const img = (file, alt) => `<img src="${IMG + file}" alt="${h(alt || '')}">`;
  const list = items => `<ol class="pr-steps">${items.map(s=>`<li>${h(s)}</li>`).join('')}</ol>`;
  const say = (text, label, cls) => `<button type="button" class="pr-btn ${cls || 'ghost'}" data-say="${h(text)}">${icon('headphones',{size:22})} ${h(label || 'Hear it')}</button>`;
  const clock = sec => `<div class="pr-timer" data-seconds="${sec}"><span class="pr-time">${fmtTime(sec)}</span><button type="button" class="pr-btn" data-timer="go">Start</button><button type="button" class="pr-btn ghost" data-timer="reset">Reset</button></div>`;
  const choices = (options, correct) => `<div class="pr-choices">${options.map((o,i)=>`<div class="pr-choice${i===correct ? ' key' : ''}"><b>${'ABC'[i]}</b><span>${o}</span></div>`).join('')}</div>`;
  const guideLines = mode => mode === 'hide' ? '<p class="pr-hidden">No words. You can do it!</p>'
    : `<div class="pr-talk">${CONVERSATION.map(l=>`<div class="pr-line ${l.who==='B' ? 'b' : l.who==='A' ? 'a' : 'both'}"><b>${l.who}</b><span>${h(mode==='keys' ? l.key : l.say)}</span></div>`).join('')}</div>`;
  const guideButtons = `<div class="pr-row"><button type="button" class="pr-btn ghost" data-guide="all">All words</button><button type="button" class="pr-btn ghost" data-guide="keys">Key words</button><button type="button" class="pr-btn ghost" data-guide="hide">Hide</button></div>`;
  const picGrid = items => `<div class="pr-grid n${items.length}">${items.map(it=>`<button type="button" class="pr-pic" data-say="${h(it.say)}">${img(it.img)}<span>${h(it.word)}</span></button>`).join('')}</div>`;

  /* ----- Part 1: English Feud, a game show with a live scoreboard -----
     Letters and scores stay in this browser tab only. Nothing is sent. */
  const FEUD_KEY = 'efc_u1_feud';
  const feudNew = () => ({letters:Array(FEUD.teams).fill(''), scores:Array(FEUD.teams).fill(0), log:Array.from({length:FEUD.teams}, ()=>[]), team:0, pick:0, turns:9});
  let feud = null, sound = null;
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
  function feudSlides(add){
    add(1, 'English Feud', stage(`${logo}<p class="feud-tag">${h(FEUD.tagline)}</p><div class="feud-lights">${teams().map(i=>`<span class="feud-team t${i}">Team ${i+1}</span>`).join('')}</div>`), {cls:'feud feud-title'});
    add(1, 'Step 1: Make 5 teams', `${list(FEUD.teamSteps)}<div class="feud-areas">${teams().map(i=>`<div class="feud-area t${i}"><b>Team ${i+1}</b></div>`).join('')}</div>`, {cls:'feud'});
    add(1, 'Step 2: Pick a mystery letter', `${list(FEUD.letterSteps)}${stage(`<div class="feud-picks">${teams().map(i=>`<button type="button" class="feud-pick t${i}" data-fpick="${i}"><b>Team ${i+1}</b><span data-letter="${i}">?</span></button>`).join('')}</div><div class="feud-letters" aria-label="Letters">${FEUD.letters.map(l=>`<button type="button" class="feud-letter" data-fletter="${l}">${l}</button>`).join('')}</div>`)}<p class="feud-help">Teacher: tap a team, then tap the letter on its card.</p>`, {cls:'feud'});
    add(1, 'Step 3: Think with your team', `<div class="feud-two">${list(FEUD.thinkSteps)}<div class="feud-topics"><b>Word topics</b>${FEUD.topics.map(x=>`<span>${h(x)}</span>`).join('')}</div></div>${stage(`<div class="feud-picks small">${teams().map(i=>`<div class="feud-pick t${i}"><b>Team ${i+1}</b><span data-letter="${i}">?</span></div>`).join('')}</div>`)}<div class="pr-tools">${clock(90)}<button type="button" class="pr-btn ghost" data-fsecs="60">60 seconds</button><button type="button" class="pr-btn ghost" data-fsecs="90">90 seconds</button></div>`, {cls:'feud'});
    add(1, 'Step 4: The word battle', `${list(FEUD.battleSteps)}<div class="feud-example"><b>Team 1 has ${h(FEUD.example.letter)}:</b>${FEUD.example.words.map(w=>`<button type="button" class="pr-chip" data-say="${h(w)}">${h(w)}!</button>`).join('')}</div>`, {cls:'feud'});
    add(1, 'Word battle!', `<div class="feud-tabs">${teams().map(i=>`<button type="button" class="feud-tab t${i}" data-fteam="${i}">Team ${i+1} <b data-letter="${i}">?</b></button>`).join('')}</div>${stage(`<div class="feud-battle">
        <div class="feud-card" data-bcard><b data-bname>Team 1</b><span data-bletter>?</span></div>
        <div class="feud-clock"><span data-bclock>${FEUD.turnSeconds}</span><small>seconds</small></div>
        <div class="feud-score"><span data-bscore>0</span><small>points</small></div></div>
        <p class="feud-status" data-bstatus aria-live="polite"></p>`)}
      <div class="feud-actions"><button type="button" class="pr-btn ghost" data-f="clock">Start clock</button><button type="button" class="pr-btn feud-yes" data-f="yes">✓ Correct +1</button><button type="button" class="pr-btn feud-no" data-f="no">✕ No point</button><button type="button" class="pr-btn ghost" data-f="undo">Undo</button><button type="button" class="pr-btn ghost" data-f="nextteam">Next team</button></div>
      <div class="feud-turns">Turns for each team: <button type="button" class="pr-btn ghost" data-f="less" aria-label="One turn less">−</button><b data-bturns>9</b><button type="button" class="pr-btn ghost" data-f="more" aria-label="One turn more">+</button></div>`, {cls:'feud'});
    add(1, 'Scoreboard', `${stage(`<div class="feud-board">${teams().map(i=>`<div class="feud-col t${i}" data-col="${i}"><b>Team ${i+1}</b><em data-letter="${i}">?</em><span data-score="${i}">0</span><div><button type="button" data-fadj="${i}" data-d="-1" aria-label="Team ${i+1}, one point less">−</button><button type="button" data-fadj="${i}" data-d="1" aria-label="Team ${i+1}, one point more">+</button></div></div>`).join('')}</div><p class="feud-winner" data-winner aria-live="polite"></p>`)}
      <div class="feud-actions"><button type="button" class="pr-btn" data-f="winner">Show the winner</button><button type="button" class="pr-btn ghost" data-f="reset">New game</button></div>`, {cls:'feud'});
  }
  function feudPaint(){
    if(!root) return;
    const sl = root.querySelector('.pr-slide'); if(!sl || !sl.classList.contains('feud')) return;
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
    if(timer){ clearInterval(timer); timer = null; }
    const box = root.querySelector('.feud-clock'); if(!box) return;
    box.classList.remove('over','running'); box.querySelector('span').textContent = FEUD.turnSeconds;
    root.querySelector('[data-f="clock"]').textContent = 'Start clock';
  }
  function feudStartClock(){
    feudStopClock();
    const box = root.querySelector('.feud-clock'), out = box.querySelector('span');
    let left = FEUD.turnSeconds; box.classList.add('running');
    root.querySelector('[data-f="clock"]').textContent = 'Stop clock';
    timer = setInterval(()=>{
      left--; out.textContent = Math.max(left,0);
      if(left <= 0){ clearInterval(timer); timer = null; box.classList.remove('running'); box.classList.add('over'); root.querySelector('[data-f="clock"]').textContent = 'Start clock'; tone([160,130], .22, 'sawtooth'); }
    }, 1000);
  }
  function feudClick(t, slide){
    const d = t.dataset;
    if(d.fsecs){ if(timer){ clearInterval(timer); timer = null; }
      const box = slide.querySelector('.pr-timer'); box.dataset.seconds = d.fsecs; delete box.dataset.left; box.classList.remove('over');
      box.querySelector('.pr-time').textContent = fmtTime(+d.fsecs); box.querySelector('[data-timer="go"]').textContent = 'Start'; return true; }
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
    if(d.f === 'clock'){ if(timer) feudStopClock(); else feudStartClock(); }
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
    feudSave(); feudPaint();
    return true;
  }

  function build(){
    const out = [];
    const add = (part, title, body, extra) => out.push(Object.assign({part, title, body}, extra || {}));

    add(0, 'Hello! Nice to meet you.', `<div class="pr-hero">${img('efc-u1-cover.jpg','Students waving hello')}<p class="pr-big">Unit 1: Greetings and self-introductions</p></div>`);
    add(0, 'Today you can', `${list(LESSON_OBJECTIVES)}<p class="pr-note">${h(LESSON_GOAL)}</p>`);

    feudSlides(add);

    VOCAB.forEach(v => add(2, v.title, `${picGrid(v.items)}<div class="pr-row"><button type="button" class="pr-btn ghost" data-words>Hide words</button></div><p class="pr-said" data-said>Tap a picture.</p>`));
    add(2, 'Partner game: Point & Say', list(POINT_AND_SAY.steps) + clock(180));
    add(2, 'How are you?', `<p class="pr-huge">${h(HOW_ARE_YOU.ask)}</p><div class="pr-row">${say(HOW_ARE_YOU.ask)}</div><div class="pr-chips">${HOW_ARE_YOU.answers.map(a=>`<button type="button" class="pr-chip" data-say="${h(a)}">${h(a)}</button>`).join('')}</div><p class="pr-big">${h(HOW_ARE_YOU.back)}</p>`);

    add(3, 'Meet My Friend', `<div class="pr-hero small">${img(ART+'meet.svg','A handshake')}</div><p class="pr-big">${h(MEET_FRIEND.intro)}</p>${list(['Listen 1: Who are they?','Listen 2: Find the answers.'])}`);
    add(3, 'Listen two times', `<button type="button" class="pr-play" data-audio="${MEET_FRIEND.audio}">${icon('play',{size:44})}<span>Play</span></button><p class="pr-big" data-count>Listened 0 times</p><ol class="pr-steps">${MEET_FRIEND.questions.map(q=>`<li>${h(q.q)}</li>`).join('')}</ol>`);
    MEET_FRIEND.questions.forEach((q,i) => add(3, `Question ${i+1}`, `<p class="pr-big">${h(q.q)}</p>${choices(q.options.map(h), q.correct)}<div class="pr-row"><button type="button" class="pr-btn" data-reveal>Show answer</button></div>`));
    add(3, 'Read and listen', `<div class="pr-script">${MEET_FRIEND.lines.map(l=>`<p><b>${h(l.who)}:</b> ${h(l.say)}</p>`).join('')}</div><div class="pr-row"><button type="button" class="pr-btn" data-audio="${MEET_FRIEND.audio}">${icon('play',{size:22})} Play again</button></div>`);
    WHO_TALKING.forEach((r,i) => add(3, `Who’s talking? ${i+1}`, `<div class="pr-row">${say(r.say, 'Listen', '')}</div>${choices(r.options.map(o=>`<strong>${h(o.name)}</strong>${o.from ? '<br>From: '+h(o.from) : ''}${o.study ? '<br>Studies: '+h(o.study) : ''}${o.fact ? '<br>'+h(o.fact) : ''}`), r.correct)}<div class="pr-row"><button type="button" class="pr-btn" data-reveal>Show answer</button></div><p class="pr-said pr-after">${h(r.say)}</p>`));

    add(4, 'Listen and repeat', `<div class="pr-frames">${MODEL_INTRO.map((l,i)=>`<button type="button" class="pr-frame" data-say="${h(l)}"><b>${i+1}</b><span>${h(l)}</span></button>`).join('')}</div>`);
    add(4, 'Build your introduction', `<div class="pr-frames">${FRAMES.map((f,i)=>`<button type="button" class="pr-frame" data-say="${h(f.say)}"><b>${i+1}</b><span>${h(f.frame)}</span></button>`).join('')}</div>`);
    ['hometowns','majors','hobbies'].forEach((k,i) => { const v = VOCAB.find(x=>x.key===k); add(4, ['I am from ___.','I study ___.','In my free time, I like ___.'][i], picGrid(v.items) + '<p class="pr-said" data-said>Choose your word.</p>'); });
    add(4, 'Your turn', list(['Go to slide 35 on your screen.','Build your introduction.','Say it to your partner two times.']) + clock(420));
    add(4, 'Key words only', `<div class="pr-keys">${KEYWORDS.map(k=>`<span>${h(k)}</span>`).join('')}</div>${clock(120)}`);
    add(4, 'Try with no paper', `<p class="pr-huge">Say it to your partner.</p><p class="pr-note">It is OK to look if you need help.</p>${clock(60)}`);
    add(4, 'Challenge', `<p class="pr-huge">${h(BECAUSE.frame)}</p><div class="pr-chips">${BECAUSE.words.map(w=>`<button type="button" class="pr-chip" data-say="${h(w)}">${h(w)}</button>`).join('')}</div><div class="pr-row">${say(BECAUSE.say)}</div><p class="pr-note">Optional</p>`);

    add(5, 'Card Challenge', list(CARD_GAME.steps) + `<p class="pr-note">${h(CARD_GAME.checker)}</p>`, {tight:true});
    const order = [3,5,1,4,0,2];
    add(5, 'Watch first: put the cards in order', `<div class="pr-seq-head">${img(CARD_GAME.practice.face,'Mina')}<ol class="pr-seq" data-seq></ol></div><div class="pr-cards">${order.map((i,n)=>`<button type="button" class="u1-colorcard c${n}" data-card="${i}">${h(CARD_GAME.practice.lines[i])}</button>`).join('')}</div>`);
    add(5, 'Play!', `<div class="pr-chips">${CARD_GAME.helpers.map(a=>`<button type="button" class="pr-chip" data-say="${h(a)}">${h(a)}</button>`).join('')}</div>${clock(480)}`);

    add(6, 'Meet Your Classmates', list(MEET.steps));
    add(6, 'Watch and listen', `${guideLines('all')}<div class="pr-row">${say(CONVERSATION.map(l=>l.say.replace(/___/g,'blank')).join(' '), 'Hear it')}</div>`, {tight:true});
    add(6, 'Meet 4 classmates', `<div data-guidebox>${guideLines('all')}</div><div class="pr-tools">${guideButtons}${clock(720)}</div>`, {tight:true});
    add(6, 'Can you say more?', list(MEET.more) + '<p class="pr-note">Optional</p>');
    add(6, 'Introduce yourself to your group', `${list(INTRODUCE_SELF.steps)}<div class="pr-keys">${SELF_KEYWORDS.map(k=>`<span>${h(k.label)}</span>`).join('')}</div>${clock(480)}`, {tight:true});

    add(7, 'Check yourself', `${list(CRITERIA)}<p class="pr-note">Yes! &nbsp;·&nbsp; Almost &nbsp;·&nbsp; Not yet</p>`);
    add(7, 'Exit ticket', `${list(['Go to slide 48 on your screen.','Write your introduction. 5 sentences or more.','Choose a number from 1 to 5.','Tap "Send my exit ticket".'])}${clock(360)}`);
    add(7, 'Nice to meet you!', `<div class="pr-hero small">${img(ART+'goodbye.svg','Waving goodbye')}</div><p class="pr-huge">See you next class!</p>`);
    return out;
  }

  function stopAll(){
    if(timer){ clearInterval(timer); timer = null; }
    if(audio){ audio.pause(); audio = null; }
    if(typeof stopSpeech === 'function') stopSpeech();
  }

  /* Wide screens (projector, laptop): every slide is laid out on one 1600 x 760
     canvas and scaled to fit, so it looks the same on any 16:9 screen. */
  function fit(){
    if(!root) return;
    const wide = root.clientWidth / root.clientHeight >= 1.25;
    root.classList.toggle('wide', wide);
    const stage = root.querySelector('.pr-stage'), slide = stage.querySelector('.pr-slide');
    if(slide) slide.style.transform = wide ? `translate(-50%,-50%) scale(${Math.min(stage.clientWidth / 1600, stage.clientHeight / 760)})` : '';
  }

  function show(i){
    stopAll();
    index = Math.max(0, Math.min(slides.length - 1, i));
    try{ sessionStorage.setItem('efc_u1_slide', String(index)); }catch(e){}
    const s = slides[index];
    const stage = root.querySelector('.pr-stage');
    stage.innerHTML = `<section class="pr-slide${s.tight ? ' tight' : ''}${s.cls ? ' ' + s.cls : ''}" aria-labelledby="prTitle"><h2 id="prTitle">${h(s.title)}</h2>${s.body}</section>`;
    stage.scrollTop = 0;
    feudPaint();
    fit();
    root.querySelector('.pr-count').textContent = `Slide ${index + 1} / ${slides.length}`;
    root.querySelector('[data-nav="prev"]').disabled = index === 0;
    root.querySelector('[data-nav="next"]').disabled = index === slides.length - 1;
    root.querySelectorAll('.pr-part').forEach((el, p)=>{
      const mine = slides.map((x,k)=>x.part===p ? k : -1).filter(k=>k>=0);
      const done = mine.filter(k=>k<=index).length / mine.length;
      el.querySelector('i').style.width = `${Math.round(done*100)}%`;
      el.classList.toggle('now', s.part === p);
    });
  }

  function onClick(e){
    const t = e.target.closest('button'); if(!t || !root.contains(t)) return;
    const slide = root.querySelector('.pr-slide');
    if(t.dataset.nav === 'prev') return show(index - 1);
    if(t.dataset.nav === 'next') return show(index + 1);
    if(t.dataset.nav === 'close') return close();
    if(t.dataset.nav === 'full') return fullScreen();
    if(t.dataset.part !== undefined) return show(slides.findIndex(x => x.part === +t.dataset.part));
    if(feudClick(t, slide)) return;
    if(t.dataset.say !== undefined){
      if(audio) audio.pause();
      speak(t.dataset.say);
      const said = slide.querySelector('[data-said]'); if(said) said.textContent = t.dataset.say;
      t.classList.add('open');
    }
    if(t.dataset.words !== undefined){
      const g = slide.querySelector('.pr-grid'); const hidden = g.classList.toggle('hide-words');
      t.textContent = hidden ? 'Show words' : 'Hide words';
      g.querySelectorAll('.open').forEach(x=>x.classList.remove('open'));
      const said = slide.querySelector('[data-said]'); if(said) said.textContent = hidden ? 'Point. Your partner says the words.' : 'Tap a picture.';
    }
    if(t.dataset.reveal !== undefined){ const on = slide.classList.toggle('shown'); t.textContent = on ? 'Hide answer' : 'Show answer'; }
    if(t.dataset.audio){
      if(typeof stopSpeech === 'function') stopSpeech();
      if(audio) audio.pause();
      audio = new Audio(t.dataset.audio);
      audio.addEventListener('ended', ()=>{
        const c = slide.querySelector('[data-count]'); if(!c) return;
        const n = (+c.dataset.n || 0) + 1; c.dataset.n = n; c.textContent = `Listened ${n} ${n===1 ? 'time' : 'times'}`;
      });
      audio.play().catch(()=>{ t.setAttribute('title','The sound did not play. Tap again.'); });
    }
    if(t.dataset.guide){ slide.querySelector('[data-guidebox]').innerHTML = guideLines(t.dataset.guide); }
    if(t.dataset.card !== undefined){
      const seq = slide.querySelector('[data-seq]'), want = seq.children.length;
      if(+t.dataset.card === want){ seq.insertAdjacentHTML('beforeend', `<li>${h(CARD_GAME.practice.lines[want])}</li>`); t.disabled = true; speak(CARD_GAME.practice.lines[want]); }
      else { t.classList.add('no'); setTimeout(()=>t.classList.remove('no'), 600); }
    }
    if(t.dataset.timer){
      const box = t.closest('.pr-timer'), out = box.querySelector('.pr-time'), go = box.querySelector('[data-timer="go"]');
      const total = +box.dataset.seconds;
      let left = box.dataset.left === undefined ? total : +box.dataset.left;
      if(t.dataset.timer === 'reset'){ clearInterval(timer); timer = null; delete box.dataset.left; out.textContent = fmtTime(total); go.textContent = 'Start'; box.classList.remove('over'); return; }
      if(timer){ clearInterval(timer); timer = null; go.textContent = 'Start'; return; }
      if(left <= 0) left = total;
      box.classList.remove('over'); go.textContent = 'Pause';
      timer = setInterval(()=>{
        left--; box.dataset.left = left; out.textContent = fmtTime(Math.max(left,0));
        if(left <= 0){ clearInterval(timer); timer = null; go.textContent = 'Start'; box.classList.add('over'); speak('Time is up!'); }
      }, 1000);
    }
  }

  function onKey(e){
    if(!root) return;
    const onControl = e.target.closest && e.target.closest('button, input, textarea');
    if(e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)){ e.preventDefault(); show(index + 1); }
    else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); show(index - 1); }
    else if(e.key === 'Home'){ e.preventDefault(); show(0); }
    else if(e.key === 'End'){ e.preventDefault(); show(slides.length - 1); }
    else if(e.key === 'f' || e.key === 'F'){ e.preventDefault(); fullScreen(); }
    else if(e.key === 'Escape' && !document.fullscreenElement){ e.preventDefault(); close(); }
    else if(e.key === 'Tab'){
      const f = [...root.querySelectorAll('button:not([disabled])')]; if(!f.length) return;
      const first = f[0], last = f[f.length-1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }

  function fullScreen(){
    if(document.fullscreenElement) return document.exitFullscreen();
    if(root.requestFullscreen) root.requestFullscreen().catch(()=>{});
  }

  /* ----- Teachers only: the slides need the Teacher Dashboard sign-in ----- */
  let asking = false, lockBox = null;
  function lockScreen(html){
    if(!lockBox){
      lockBox = document.createElement('div');
      lockBox.className = 'pr-lock'; lockBox.setAttribute('role','dialog'); lockBox.setAttribute('aria-modal','true'); lockBox.setAttribute('aria-label','Teachers only');
      lockBox.addEventListener('click', e=>{
        const b = e.target.closest('[data-lock]'); if(!b) return;
        closeLock(); if(b.dataset.lock === 'again') open();
      });
      document.body.appendChild(lockBox); document.body.classList.add('pr-open');
    }
    lockBox.innerHTML = `<div class="pr-lockbox">${html}</div>`;
  }
  function closeLock(){ if(!lockBox) return; lockBox.remove(); lockBox = null; document.body.classList.remove('pr-open'); }
  async function open(){
    if(root || asking) return;
    asking = true; opener = document.activeElement;
    lockScreen('<h2>Teachers only</h2><p>Checking your sign-in...</p>');
    let ok = false, failed = false;
    try{
      ok = await Promise.race([window.TeacherLock.isTeacher(), new Promise((res, rej)=> setTimeout(()=> rej(new Error('slow')), 12000))]);
    }catch(e){ failed = true; }
    asking = false;
    if(!lockBox) return;
    if(ok){ closeLock(); return start(); }
    const link = window.TeacherLock && window.TeacherLock.dashboard || '../../../teacher/index.html';
    lockScreen(`<h2>Teachers only</h2><p>${failed ? 'We could not check your sign-in. Check the internet, then try again.' : 'Sign in on the Teacher Dashboard first. Then come back here.'}</p>
      <a class="pr-btn" href="${h(link)}" target="_blank" rel="noopener">Teacher sign in</a>
      <button type="button" class="pr-btn ghost" data-lock="again">Try again</button>
      <button type="button" class="pr-btn ghost" data-lock="back">Back to the lesson</button>`);
    lockBox.querySelector('[data-lock="back"]').focus();
  }

  function start(){
    if(root) return;
    slides = slides || build();
    root = document.createElement('div');
    root.className = 'pr';
    root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label','Unit 1 classroom slides');
    root.innerHTML = `
      <nav class="pr-progress" aria-label="Lesson parts">${PARTS.map((p,i)=>`<button type="button" class="pr-part" data-part="${i}"><span>${p}</span><u><i></i></u></button>`).join('')}</nav>
      <div class="pr-stage"></div>
      <div class="pr-controls">
        <button type="button" class="pr-btn ghost" data-nav="close" aria-label="Close">✕<span class="pr-lbl"> Close</span></button>
        ${document.documentElement.requestFullscreen ? '<button type="button" class="pr-btn ghost" data-nav="full">Full screen</button>' : ''}
        <span class="pr-count" aria-live="polite"></span>
        <button type="button" class="pr-btn ghost" data-nav="prev" aria-label="Previous">←<span class="pr-lbl"> Previous</span></button>
        <button type="button" class="pr-btn" data-nav="next">Next →</button>
      </div>`;
    document.body.appendChild(root);
    document.body.classList.add('pr-open');
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', fit); document.addEventListener('fullscreenchange', fit);
    let saved = 0; try{ saved = +sessionStorage.getItem('efc_u1_slide') || 0; }catch(e){}
    show(saved);
    root.querySelector('[data-nav="next"]').focus();
  }

  function close(){
    stopAll();
    if(document.fullscreenElement) document.exitFullscreen();
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', fit); document.removeEventListener('fullscreenchange', fit);
    root.remove(); root = null;
    document.body.classList.remove('pr-open');
    if(opener && opener.focus) opener.focus();
  }

  document.addEventListener('click', e=>{ if(e.target.closest && e.target.closest('[data-present]')){ e.preventDefault(); open(); } });
  window.addEventListener('load', ()=>{ if(new URLSearchParams(location.search).get('present') === '1') open(); });
  window.openPresentation = open;
  /* The student screens ask for the board's slide number and part name. */
  window.efcSlideNo = title => { slides = slides || build(); return slides.findIndex(s => s.title === title) + 1; };
  window.efcPartName = n => PARTS[n];
})();
