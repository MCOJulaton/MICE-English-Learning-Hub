/* ===================== EFC GAMES (English for Communication) =====================
   Small, reusable class games for the one-screen slides (js/lesson-slides.js).
   Added 2026-12-09 so the units do not all use the same activities.
   Each game gives HTML for a slide (G.bingo, G.peek, G.train, G.rounds, G.circles) and Games.click()
   handles the taps. A unit calls Games.click(t, slide, deck) first in its click() function,
   Games.paint(slide) in draw(), and Games.stop() in the engine's stop.
   Words and sentences are spoken with speak() (recorded voices, js/efc-voice.js).
   Nothing here is sent anywhere. A game only marks itself finished with deck.check(). */
(function(){
  'use strict';
  const h = s => (typeof esc === 'function' ? esc(s) : String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'));
  const J = o => h(JSON.stringify(o));
  const P = a => JSON.parse(a || '[]');
  const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const say = (t, o) => { if(typeof speak === 'function') speak(t, o); };
  const IMG = '../../../assets/images/';
  const G = {};
  let tick = null, peeking = null;

  /* ---------- Bingo: listen, find the picture, tap it. 3 x 3, the middle is free ---------- */
  /* items: 8 of {file, alt, word}. The board is mixed up every time the slide opens. */
  G.bingo = (id, items) => {
    const cells = shuffle(items.slice(0, 8)); cells.splice(4, 0, null);
    return `<div class="g-bingo" data-gbingo="${id}" data-words="${J(items.map(x => x.word))}" data-called="[]">
      <div class="g-board">${cells.map((c, i) => c
        ? `<button type="button" class="g-cell" data-gcell="${i}" aria-pressed="false"><img src="${IMG}${c.file}" alt="${h(c.alt || '')}"><span>${h(c.word)}</span></button>`
        : `<button type="button" class="g-cell free on" data-gcell="${i}" disabled aria-label="Free square"><b>★</b><span>FREE</span></button>`).join('')}</div>
      <div class="g-side">
        <button type="button" class="pr-btn g-call" data-gcall><span class="g-ico">♪</span> <span data-gcalllabel>Call a word</span></button>
        <p class="g-called" data-gcalled aria-live="polite">Tap the button to hear a word.</p>
        <button type="button" class="pr-btn ghost" data-gshowcalled>Show called words</button>
        <p class="g-list" data-glist hidden></p>
        <p class="g-win" data-gwin hidden>BINGO! Three in a row!</p>
      </div></div>`;
  };

  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function bingoClick(t, box){
    const d = t.dataset;
    if(d.gcell !== undefined){
      const on = t.classList.toggle('on'); t.setAttribute('aria-pressed', on);
      const marked = [...box.querySelectorAll('.g-cell')].map(c => c.classList.contains('on'));
      const win = LINES.some(l => l.every(i => marked[i]));
      const banner = box.querySelector('[data-gwin]');
      if(win && banner.hidden){ banner.hidden = false; say('Bingo!'); }
      if(!win) banner.hidden = true;
      return true;
    }
    if(d.gcall !== undefined){
      const words = P(box.dataset.words); let called = P(box.dataset.called);
      if(called.length >= words.length){ called = []; }
      const next = shuffle(words.filter(w => !called.includes(w)))[0];
      called.push(next); box.dataset.called = JSON.stringify(called);
      box.querySelector('[data-gcalled]').textContent = `Word ${called.length} of ${words.length}. Listen again? Tap the button.`;
      box.querySelector('[data-gcalllabel]').textContent = called.length >= words.length ? 'Last word. Tap to start again' : 'Next word';
      const list = box.querySelector('[data-glist]'); list.textContent = called.join(', ');
      say(next); box.dataset.last = next; return true;
    }
    if(d.gshowcalled !== undefined){ const l = box.querySelector('[data-glist]'); l.hidden = !l.hidden; t.textContent = l.hidden ? 'Show called words' : 'Hide called words'; return true; }
    return false;
  }

  /* ---------- Secret card: hold to see it, then act it out (charades) ---------- */
  G.peek = (id, items, label) => `<div class="g-peek" data-gpeekbox="${id}" data-items="${J(items)}" data-n="-1">
    <button type="button" class="g-card" data-gpeek aria-label="Hold to see your secret card"><span class="g-back"><b>?</b><i>Hold to see<br>${h(label || 'your secret hobby')}</i></span><span class="g-front" hidden></span></button>
    <button type="button" class="pr-btn ghost" data-gnewcard>New secret card</button></div>`;
  function peekShow(btn, on){
    const box = btn.closest('[data-gpeekbox]'), items = P(box.dataset.items);
    const front = btn.querySelector('.g-front'), back = btn.querySelector('.g-back');
    if(on){
      let n = +box.dataset.n; if(n < 0) n = Math.floor(Math.random() * items.length);
      box.dataset.n = n; const c = items[n];
      front.innerHTML = `${c.file ? `<img src="${IMG}${c.file}" alt="${h(c.alt || '')}">` : ''}<b>${h(c.word).split(' | ').join('<br>')}</b>`;
    }
    front.hidden = !on; back.hidden = on; btn.classList.toggle('open', on);
  }
  function peekNew(box){
    const items = P(box.dataset.items); let n = +box.dataset.n, m;
    do { m = Math.floor(Math.random() * items.length); } while(items.length > 1 && m === n);
    box.dataset.n = m;
  }
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-gpeek]'); if(b){ e.preventDefault(); peeking = b; peekShow(b, true); } });
  const unpeek = () => { if(peeking){ peekShow(peeking, false); peeking = null; } };
  document.addEventListener('pointerup', unpeek); document.addEventListener('pointercancel', unpeek);
  document.addEventListener('contextmenu', e => { if(e.target.closest && e.target.closest('[data-gpeek]')) e.preventDefault(); });

  /* ---------- Sentence Train: put the words in order ---------- */
  /* rows: [{id, text}] */
  G.train = rows => `<div class="g-train">${rows.map(r => `<div class="g-trow" data-gt="${r.id}" data-target="${h(r.text)}">
      <div class="g-ans" data-gans></div>
      <div class="g-bank">${shuffle(r.text.split(' ').map((w, i) => ({w, i}))).map(x => `<button type="button" class="g-tok" data-gtok="${x.i}">${h(x.w)}</button>`).join('')}</div>
      <button type="button" class="g-reset" data-gtreset aria-label="Start this sentence again">↺</button></div>`).join('')}</div>`;
  function trainCheck(row, deck){
    const bank = row.querySelector('.g-bank'), ans = row.querySelector('[data-gans]');
    if(bank.children.length) return;
    const got = [...ans.children].map(b => b.textContent).join(' ');
    if(got === row.dataset.target){
      row.classList.remove('bad'); row.classList.add('ok');
      const done = getS('train', []); if(!done.includes(row.dataset.gt)){ done.push(row.dataset.gt); setS('train', done); }
      say(row.dataset.target); if(deck && deck.check) deck.check();
    } else { row.classList.add('bad'); setTimeout(() => row.classList.remove('bad'), 700); }
  }
  function trainClick(t, row, deck){
    if(t.dataset.gtreset !== undefined){
      const bank = row.querySelector('.g-bank'), ans = row.querySelector('[data-gans]');
      [...ans.children].forEach(b => bank.appendChild(b)); row.classList.remove('ok', 'bad');
      const done = getS('train', []).filter(x => x !== row.dataset.gt); setS('train', done); return true;
    }
    if(row.classList.contains('ok')) return true;
    const bank = row.querySelector('.g-bank'), ans = row.querySelector('[data-gans]');
    if(bank.contains(t)) ans.appendChild(t); else ans.contains(t) && bank.appendChild(t);
    row.classList.remove('bad'); trainCheck(row, deck); return true;
  }
  G.trainDone = ids => ids.every(id => getS('train', []).includes(id));
  G.trainCount = ids => ids.filter(id => getS('train', []).includes(id)).length;

  /* ---------- Speed rounds: a new question and a new partner every round ---------- */
  /* rounds: [{q, a}] question and answer frame. */
  G.rounds = (id, rounds, secs) => `<div class="g-rounds" data-grounds="${id}" data-r="${J(rounds)}" data-secs="${secs}" data-i="0">
    <p class="g-rn">Round <b data-grn>1</b> of ${rounds.length}</p>
    <p class="g-q" data-gq>${h(rounds[0].q)}</p><p class="g-a" data-ga>${h(rounds[0].a)}</p>
    <div class="g-clock"><span class="g-time" data-gtime>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</span>
      <button type="button" class="pr-btn" data-gstart>Start</button>
      <button type="button" class="pr-btn ghost" data-gnext>Next round →</button></div></div>`;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.max(s, 0) % 60).padStart(2, '0')}`;
  function roundsClick(t, box){
    const d = t.dataset, secs = +box.dataset.secs, time = box.querySelector('[data-gtime]');
    if(d.gstart !== undefined){
      if(tick){ clearInterval(tick); tick = null; t.textContent = 'Start'; return true; }
      let left = box.dataset.left === undefined ? secs : +box.dataset.left; if(left <= 0) left = secs;
      box.classList.remove('over'); t.textContent = 'Pause';
      tick = setInterval(() => {
        left--; box.dataset.left = left; time.textContent = clock(left);
        if(left <= 0){ clearInterval(tick); tick = null; t.textContent = 'Start'; box.classList.add('over'); say('Time to change partners!'); }
      }, 1000);
      return true;
    }
    if(d.gnext !== undefined){
      if(tick){ clearInterval(tick); tick = null; }
      const r = P(box.dataset.r); let i = +box.dataset.i + 1; if(i >= r.length) i = 0;
      box.dataset.i = i; delete box.dataset.left; box.classList.remove('over');
      box.querySelector('[data-gstart]').textContent = 'Start'; time.textContent = clock(secs);
      box.querySelector('[data-grn]').textContent = i + 1;
      box.querySelector('[data-gq]').textContent = r[i].q; box.querySelector('[data-ga]').textContent = r[i].a;
      if(r[i].say) say(r[i].say); else if(!r[i].mute) say(r[i].q); return true;
    }
    return false;
  }

  /* ---------- Two circles picture (inner and outer) ---------- */
  G.circles = () => `<svg class="g-circles" viewBox="0 0 360 300" aria-hidden="true">
    <circle cx="180" cy="150" r="124" fill="none" stroke="#D9740F" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
    <circle cx="180" cy="150" r="70" fill="none" stroke="#163B65" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
    ${[0,45,90,135,180,225,270,315].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(180 + 124 * Math.cos(r)).toFixed(1)}" cy="${(150 + 124 * Math.sin(r)).toFixed(1)}" r="15" fill="#D9740F"/><circle cx="${(180 + 70 * Math.cos(r)).toFixed(1)}" cy="${(150 + 70 * Math.sin(r)).toFixed(1)}" r="15" fill="#163B65"/>`; }).join('')}
    <path d="M308 60l22 18-26 8" fill="none" stroke="#D9740F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;


  /* ---------- Memory Match: turn two cards, find a photo and its word ---------- */
  /* pairs: [{file, alt, word}] */
  G.memory = (id, pairs) => {
    const cards = shuffle(pairs.flatMap((p, k) => [{k, t:'pic', p}, {k, t:'word', p}]));
    return `<div class="g-memory" data-gmem="${id}" data-pairs="${pairs.length}" data-moves="0" data-found="0">
      <div class="g-mgrid">${cards.map(c => `<button type="button" class="g-mc" data-gmc="${c.k}" aria-label="Card, face down"><span class="g-mb">?</span><span class="g-mf" hidden>${c.t === 'pic' ? `<img src="${IMG}${c.p.file}" alt="${h(c.p.alt || '')}">` : `<b>${h(c.p.word)}</b>`}</span></button>`).join('')}</div>
      <p class="g-mnote" data-gmnote aria-live="polite">Turn two cards. Find the photo and the word.</p></div>`;
  };
  let memLock = false;
  function memClick(t, box){
    const c = t.closest('.g-mc'); if(!c || memLock || c.classList.contains('up') || c.classList.contains('hit')) return true;
    const show = (x, on) => { x.classList.toggle('up', on); x.querySelector('.g-mb').hidden = on; x.querySelector('.g-mf').hidden = !on; };
    show(c, true);
    const open = [...box.querySelectorAll('.g-mc.up')];
    if(open.length < 2) return true;
    box.dataset.moves = +box.dataset.moves + 1;
    const [a, b] = open, note = box.querySelector('[data-gmnote]');
    if(a.dataset.gmc === b.dataset.gmc){
      [a, b].forEach(x => { x.classList.remove('up'); x.classList.add('hit'); });
      box.dataset.found = +box.dataset.found + 1;
      const word = (a.querySelector('b') || b.querySelector('b')).textContent; say(word);
      note.textContent = +box.dataset.found >= +box.dataset.pairs ? `You found all ${box.dataset.pairs} pairs in ${box.dataset.moves} turns!` : `Yes! ${word}. ${box.dataset.found} of ${box.dataset.pairs}.`;
    } else {
      memLock = true; note.textContent = 'Not a match. Try again.';
      setTimeout(() => { show(a, false); show(b, false); memLock = false; }, 1000);
    }
    return true;
  }

  /* ---------- Match Columns: words in column A, photos in column B. Tap one, then its partner ---------- */
  /* pairs: [{file, alt, word}] */
  G.columns = (id, pairs) => {
    const pics = shuffle(pairs.map((p, k) => ({k, p})));
    return `<div class="g-cols" data-gcols="${id}" data-pairs="${pairs.length}" data-found="0">
      <div class="g-ca"><p class="g-chead">A. Words</p>${pairs.map((p, k) => `<button type="button" class="g-cw" data-gck="${k}" aria-pressed="false"><i>${k + 1}</i><b>${h(p.word)}</b></button>`).join('')}</div>
      <div class="g-cb"><p class="g-chead">B. Photos</p><div class="g-cpics">${pics.map((c, i) => `<button type="button" class="g-cp" data-gck="${c.k}" aria-pressed="false"><i>${String.fromCharCode(65 + i)}</i><img src="${IMG}${c.p.file}" alt="${h(c.p.alt || '')}"><span></span></button>`).join('')}</div></div>
      <p class="g-mnote" data-gcnote aria-live="polite">Tap a word. Then tap its photo.</p></div>`;
  };
  function colsClick(t, box){
    const c = t.closest('.g-cw, .g-cp'); if(!c || c.classList.contains('hit')) return true;
    const note = box.querySelector('[data-gcnote]'), mine = c.classList.contains('g-cw') ? '.g-cw' : '.g-cp', other = mine === '.g-cw' ? '.g-cp' : '.g-cw';
    const pick = (x, on) => { x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); };
    box.querySelectorAll(mine + '.sel').forEach(x => pick(x, false));
    const first = box.querySelector(other + '.sel');
    if(!first){ pick(c, true); note.textContent = mine === '.g-cw' ? 'Now tap the photo.' : 'Now tap the word.'; return true; }
    if(first.dataset.gck === c.dataset.gck){
      const word = mine === '.g-cw' ? c : first, pic = mine === '.g-cw' ? first : c;
      [word, pic].forEach(x => { pick(x, false); x.classList.add('hit'); });
      const name = word.querySelector('b').textContent; say(name);
      pic.querySelector('span').innerHTML = `${word.querySelector('i').textContent}<em>. ${h(name)}</em>`;
      box.dataset.found = +box.dataset.found + 1;
      note.textContent = +box.dataset.found >= +box.dataset.pairs ? `All ${box.dataset.pairs} are correct. Well done!` : `Yes! ${name}. ${box.dataset.found} of ${box.dataset.pairs}.`;
    } else {
      pick(first, false); [first, c].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 700); });
      note.textContent = 'Not a match. Try again.';
    }
    return true;
  }

  /* ---------- Word Sort: put each sentence in the right box (TO, IN, AT, ON) ---------- */
  /* items: [{id, text with ___, ans}]  buckets: ['TO','IN','AT','ON'] */
  G.sort = (id, items, buckets, opts) => `<div class="g-sort" data-gsort="${id}" data-buckets="${J(buckets)}" data-wrong="${h((opts && opts.wrong) || 'Not that one. Try another word.')}">
    <div class="g-sbank">${items.map(it => `<button type="button" class="g-scard" data-gsid="${it.id}" data-gsans="${h(it.ans)}" data-gstext="${h(it.text)}"${it.fix ? ` data-gsfix="${h(it.fix)}"` : ''}${it.mute ? ' data-gsmute="1"' : ''}>${h(it.text)}</button>`).join('')}</div>
    <div class="g-sbuckets" style="grid-template-columns:repeat(${buckets.length},minmax(0,1fr))">${buckets.map(b => `<div class="g-sb" data-gsb="${h(b)}"><button type="button" class="g-sbh" data-gsbucket="${h(b)}">${h(b)}</button><div class="g-sbl"></div></div>`).join('')}</div>
    <p class="g-mnote" data-gsnote aria-live="polite">${h((opts && opts.hint) || 'Tap a sentence. Then tap the word that fits.')}</p></div>`;
  function sortClick(t, box, deck){
    const note = box.querySelector('[data-gsnote]');
    const card = t.closest('.g-scard'), head = t.closest('[data-gsbucket]');
    if(card){ box.querySelectorAll('.g-scard.sel').forEach(x => x.classList.remove('sel')); card.classList.add('sel'); note.textContent = 'Which box is right?'; return true; }
    if(head){
      const sel = box.querySelector('.g-scard.sel');
      if(!sel){ note.textContent = 'Tap a sentence first.'; return true; }
      const col = head.closest('.g-sb');
      if(sel.dataset.gsans === head.dataset.gsbucket){ sortPlace(sel, col); const ids = getS('sort', []); if(!ids.includes(sel.dataset.gsid)){ ids.push(sel.dataset.gsid); setS('sort', ids); }
        if(!sel.dataset.gsmute) say(sel.dataset.gstext.replace('___', head.dataset.gsbucket.toLowerCase()));
        const left = box.querySelectorAll('.g-sbank .g-scard').length;
        note.textContent = left ? `Good! ${left} to go.` : 'All sorted. Well done!'; if(deck && deck.check) deck.check(); }
      else { col.classList.add('bad'); setTimeout(() => col.classList.remove('bad'), 600); note.textContent = box.dataset.wrong; }
      return true;
    }
    return false;
  }
  function sortPlace(card, col){
    const line = document.createElement('p'); line.className = 'g-sdone';
    const b = col.querySelector('[data-gsbucket]').dataset.gsbucket;
    line.innerHTML = h(card.dataset.gstext).replace('___', `<mark>${h(b.toLowerCase())}</mark>`) + (card.dataset.gsfix ? ` <mark>→ ${h(card.dataset.gsfix)}</mark>` : '');
    col.querySelector('.g-sbl').appendChild(line); card.remove();
  }
  G.sortDone = ids => ids.every(id => getS('sort', []).includes(id));
  G.sortCount = ids => ids.filter(id => getS('sort', []).includes(id)).length;

  /* ---------- Hold-to-see cards: two partners, two different cards (information gap) ---------- */
  /* cards: [{label, html}] */
  G.hold = (id, cards) => `<div class="g-hold" data-ghbox="${id}">
    <div class="g-hbtns">${cards.map((c, i) => `<button type="button" class="pr-btn g-hb" data-ghold="${i}">${h(c.label)}<small>Hold to see</small></button>`).join('')}</div>
    <div class="g-hshow">${cards.map((c, i) => `<div class="g-hcard" data-ghcard="${i}" hidden>${c.html}</div>`).join('')}<p class="g-hhide">Your card is hidden. Do not show your partner.</p></div></div>`;
  let holding = null;
  const holdShow = (btn, on) => {
    const box = btn.closest('[data-ghbox]'); if(!box) return;
    box.querySelectorAll('.g-hcard').forEach(c => { c.hidden = !(on && c.dataset.ghcard === btn.dataset.ghold); });
    box.querySelector('.g-hhide').hidden = on; btn.classList.toggle('open', on);
  };
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-ghold]'); if(b){ e.preventDefault(); holding = b; holdShow(b, true); } });
  const unhold = () => { if(holding){ holdShow(holding, false); holding = null; } };
  document.addEventListener('pointerup', unhold); document.addEventListener('pointercancel', unhold);
  document.addEventListener('contextmenu', e => { if(e.target.closest && e.target.closest('[data-ghold]')) e.preventDefault(); });


  /* ---------- Zoom Guess: a photo starts very close up, then zooms out. Guess the word. ---------- */
  /* items: [{file, alt, word}] */
  G.zoom = (id, items) => `<div class="g-zoom" data-gzoom="${id}" data-items="${J(items)}" data-i="0" data-step="0">
    <div class="g-zframe"><img data-gzimg src="${IMG}${items[0].file}" alt=""></div>
    <p class="g-zword" data-gzword aria-live="polite">What is it? Guess with a partner.</p>
    <div class="pr-row"><button type="button" class="pr-btn ghost" data-gzout>Zoom out</button><button type="button" class="pr-btn" data-gzshow>Show the word</button><button type="button" class="pr-btn ghost" data-gznext>Next photo →</button></div>
    <p class="g-mnote" data-gzcount>Photo 1 of ${items.length}</p></div>`;
  const ZSCALE = [3.4, 2.2, 1.4, 1];
  function zoomPaint(box){
    const items = P(box.dataset.items), i = +box.dataset.i, st = +box.dataset.step, img = box.querySelector('[data-gzimg]');
    const o = [[22,30],[72,60],[40,70],[65,25],[30,55],[55,45],[80,35],[20,75]][i % 8];
    img.src = IMG + items[i].file; img.alt = st >= 3 ? (items[i].alt || '') : '';
    img.style.transformOrigin = `${o[0]}% ${o[1]}%`; img.style.transform = `scale(${ZSCALE[Math.min(st, 3)]})`;
    box.querySelector('[data-gzcount]').textContent = `Photo ${i + 1} of ${items.length}`;
  }
  function zoomClick(t, box){
    const d = t.dataset, items = P(box.dataset.items), word = box.querySelector('[data-gzword]');
    if(d.gzout !== undefined){ box.dataset.step = Math.min(+box.dataset.step + 1, 3); zoomPaint(box); return true; }
    if(d.gzshow !== undefined){ box.dataset.step = 3; zoomPaint(box); const w = items[+box.dataset.i].word; word.textContent = w; say(w); return true; }
    if(d.gznext !== undefined){ box.dataset.i = (+box.dataset.i + 1) % items.length; box.dataset.step = 0; word.textContent = 'What is it? Guess with a partner.'; zoomPaint(box); return true; }
    return false;
  }

  /* ---------- Spot the Mistake: tap the wrong word, or tap "No mistake" ---------- */
  /* rows: [{id, text, bad (word number from 0, or -1 for none), fix (the right sentence)}] */
  G.spot = rows => `<div class="g-spot">${rows.map(r => `<div class="g-srow" data-gsp="${r.id}" data-bad="${r.bad}" data-fix="${h(r.fix)}">
      <div class="g-swords">${r.text.split(' ').map((w, i) => `<button type="button" class="g-sw" data-gsw="${i}">${h(w)}</button>`).join('')}</div>
      <button type="button" class="g-sok" data-gsok>No mistake</button></div>`).join('')}</div>`;
  function spotClick(t, row, deck){
    if(row.classList.contains('ok')) return true;
    const bad = +row.dataset.bad, w = t.closest('.g-sw'), none = t.closest('[data-gsok]');
    const right = w ? (+w.dataset.gsw === bad) : (none && bad === -1);
    if(right){
      row.classList.remove('no'); row.classList.add('ok');
      if(w) w.classList.add('wrong');
      const fix = document.createElement('span'); fix.className = 'g-sfix'; fix.textContent = '✓ ' + row.dataset.fix; row.appendChild(fix);
      const ids = getS('spot', []); if(!ids.includes(row.dataset.gsp)){ ids.push(row.dataset.gsp); setS('spot', ids); }
      say(row.dataset.fix); if(deck && deck.check) deck.check();
    } else { row.classList.add('no'); setTimeout(() => row.classList.remove('no'), 600); }
    return true;
  }
  G.spotCount = ids => ids.filter(id => getS('spot', []).includes(id)).length;


  /* ---------- What's Missing? Look at the pictures. One is hidden. Which one? ---------- */
  /* items: [{file, alt, word}] */
  G.missing = (id, items) => `<div class="g-miss" data-gmiss="${id}" data-items="${J(items)}" data-hide="-1">
    <div class="g-mgrid3">${items.map((c, i) => `<div class="g-mcell" data-gmcell="${i}"><img src="${IMG}${c.file}" alt="${h(c.alt || '')}"><span>${h(c.word)}</span><b class="g-qmark" hidden>?</b></div>`).join('')}</div>
    <p class="g-mnote" data-gmsg aria-live="polite">Look at the pictures. Remember them.</p>
    <div class="pr-row"><button type="button" class="pr-btn" data-gmhide>Hide one</button><button type="button" class="pr-btn ghost" data-gmshow>Show it</button></div></div>`;
  function missClick(t, box){
    const d = t.dataset, cells = [...box.querySelectorAll('.g-mcell')], msg = box.querySelector('[data-gmsg]'), items = P(box.dataset.items);
    const set = (i, hide) => { const c = cells[i]; c.classList.toggle('gone', hide); c.querySelector('img').hidden = hide; c.querySelector('span').hidden = hide; c.querySelector('.g-qmark').hidden = !hide; };
    if(d.gmhide !== undefined){
      const old = +box.dataset.hide; if(old >= 0) set(old, false);
      let n; do { n = Math.floor(Math.random() * cells.length); } while(n === old && cells.length > 1);
      set(n, true); box.dataset.hide = n; msg.textContent = 'Close your eyes... open! What is missing? Say: "The ___ is missing."'; return true;
    }
    if(d.gmshow !== undefined){
      const n = +box.dataset.hide; if(n < 0){ msg.textContent = 'Tap "Hide one" first.'; return true; }
      set(n, false); box.dataset.hide = -1; msg.textContent = items[n].word; say(items[n].word); return true;
    }
    return false;
  }

  /* ---------- Slot machine: spin three reels and say the sentences ---------- */
  /* reels: [{label, opts:[text], line:'I want to visit {v}.'}] */
  G.slots = (id, reels) => `<div class="g-slots" data-gslots="${id}" data-reels="${J(reels)}">
    <div class="g-reels">${reels.map((r, i) => `<div class="g-reel"><small>${h(r.label)}</small><b data-gsv="${i}">${h(r.opts[0])}</b></div>`).join('')}</div>
    <div class="g-slines" data-gslines>${reels.map(r => `<p>${h(r.line.replace('{v}', r.opts[0]))}</p>`).join('')}</div>
    <div class="pr-row"><button type="button" class="pr-btn" data-gspin>Spin!</button><button type="button" class="pr-btn ghost" data-gshear>Hear it</button></div></div>`;
  let spinTimer = null;
  function slotsClick(t, box){
    const reels = P(box.dataset.reels), vals = [...box.querySelectorAll('[data-gsv]')], lines = box.querySelector('[data-gslines]');
    const paint = () => { lines.innerHTML = reels.map((r, i) => `<p>${h(r.line.replace('{v}', vals[i].textContent))}</p>`).join(''); };
    if(t.dataset.gspin !== undefined){
      if(spinTimer) clearInterval(spinTimer);
      let n = 0; box.classList.add('spin');
      spinTimer = setInterval(() => {
        reels.forEach((r, i) => { vals[i].textContent = r.opts[Math.floor(Math.random() * r.opts.length)]; });
        if(++n >= 9){ clearInterval(spinTimer); spinTimer = null; box.classList.remove('spin'); paint(); }
      }, 90);
      return true;
    }
    if(t.dataset.gshear !== undefined){
      const l = reels.map((r, i) => r.line.replace('{v}', vals[i].textContent));
      if(typeof speakItems === 'function') speakItems(l.map(text => ({text})));
      return true;
    }
    return false;
  }


  /* ---------- Listen and Tap Race: hear a word, tap its picture, finish all of them fast ---------- */
  /* items: [{key, say, html}]  say = what is spoken. html = the picture on the button. */
  G.race = (id, items) => `<div class="g-race" data-grace="${id}" data-items="${J(items.map(x => ({key:x.key, say:x.say})))}" data-i="-1">
    <div class="g-rgrid">${items.map(x => `<button type="button" class="g-rb" data-grkey="${h(x.key)}" disabled>${x.html}</button>`).join('')}</div>
    <p class="g-mnote" data-grmsg aria-live="polite">Tap Start. Listen. Tap the right picture.</p>
    <div class="pr-row"><button type="button" class="pr-btn" data-grstart>Start</button><button type="button" class="pr-btn ghost" data-grhear hidden>Hear again</button></div></div>`;
  function raceClick(t, box){
    const d = t.dataset, items = P(box.dataset.items), msg = box.querySelector('[data-grmsg]');
    const next = () => {
      const q = box._q;
      if(!q || !q.length){
        const secs = Math.round((Date.now() - box._t0) / 1000);
        msg.textContent = `Done! ${items.length} of ${items.length} in ${secs} seconds. Race again?`;
        box.querySelectorAll('.g-rb').forEach(b => b.disabled = true); box.querySelector('[data-grhear]').hidden = true;
        box.querySelector('[data-grstart]').textContent = 'Start again'; box._q = null; box._cur = null; return;
      }
      box._cur = q[0]; msg.textContent = `Listen... ${items.length - q.length + 1} of ${items.length}`; say(q[0].say);
    };
    if(d.grstart !== undefined){
      box._q = shuffle(items); box._t0 = Date.now();
      box.querySelectorAll('.g-rb').forEach(b => { b.disabled = false; b.classList.remove('hit', 'bad'); });
      box.querySelector('[data-grhear]').hidden = false; box.querySelector('[data-grstart]').textContent = 'Restart';
      next(); return true;
    }
    if(d.grhear !== undefined){ if(box._cur) say(box._cur.say); return true; }
    const b = t.closest('.g-rb');
    if(b && box._q && box._cur){
      if(b.dataset.grkey === box._cur.key){ b.classList.add('hit'); b.disabled = true; box._q.shift(); next(); }
      else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 500); msg.textContent = 'Not that one. Listen again.'; say(box._cur.say); }
    }
    return true;
  }

  /* ---------- Topic deck: flip a topic card ---------- */
  /* items: [{title, text, say}] */
  G.deck = (id, items) => `<div class="g-deck" data-gdeck="${id}" data-items="${J(items)}" data-n="-1">
    <div class="g-dcard" data-gdcard><b data-gdtitle>Flip a topic card</b><span data-gdtext>Tap the button. Your teacher or a partner reads it.</span></div>
    <div class="pr-row"><button type="button" class="pr-btn" data-gdflip>Flip a topic</button><button type="button" class="pr-btn ghost" data-gdhear>Hear it</button></div></div>`;
  function deckClick(t, box){
    const items = P(box.dataset.items);
    if(t.dataset.gdflip !== undefined){
      let n = +box.dataset.n, m; do { m = Math.floor(Math.random() * items.length); } while(items.length > 1 && m === n);
      box.dataset.n = m; box.querySelector('[data-gdtitle]').textContent = items[m].title; box.querySelector('[data-gdtext]').textContent = items[m].text; say(items[m].say); return true;
    }
    if(t.dataset.gdhear !== undefined){ const n = +box.dataset.n; if(n >= 0) say(items[n].say); return true; }
    return false;
  }

  /* ---------- Opinion line: five positions from "strongly agree" to "strongly disagree" ---------- */
  G.spectrum = labels => `<svg class="g-spectrum" viewBox="0 0 900 160" aria-hidden="true"><path d="M110 70h680" stroke="#163B65" stroke-width="8" stroke-linecap="round"/><path d="M110 70h110" stroke="#1F7A45" stroke-width="8" stroke-linecap="round"/><path d="M680 70h110" stroke="#B23A48" stroke-width="8" stroke-linecap="round"/>${labels.map((l, i) => { const x = 110 + i * 170; const c = i < 2 ? '#1F7A45' : i > 2 ? '#B23A48' : '#D9740F'; return `<circle cx="${x}" cy="70" r="22" fill="${c}"/><text x="${x}" y="125" text-anchor="middle" font-size="22" font-weight="700" fill="#163B65" font-family="Inter,Arial,sans-serif">${h(l)}</text>`; }).join('')}</svg>`;


  /* ---------- Odd One Out: four pictures, tap the one that does not belong ---------- */
  /* rounds: [{items:[{file, alt, word} x4], odd:index, say:'reason sentence'}] */
  G.odd = (id, rounds) => `<div class="g-odd" data-godd="${id}" data-r="${J(rounds)}" data-i="0">
    <div class="g-ogrid" data-gogrid></div>
    <p class="g-mnote" data-gomsg aria-live="polite"></p>
    <div class="pr-row"><button type="button" class="pr-btn" data-gonext hidden>Next round</button></div></div>`;
  function oddPaint(box){
    const r = P(box.dataset.r), i = +box.dataset.i, rd = r[i];
    box.querySelector('[data-gogrid]').innerHTML = rd.items.map((x, n) => `<button type="button" class="g-ob" data-gopick="${n}"><img src="${IMG}${x.file}" alt="${h(x.alt || '')}"><span>${h(x.word)}</span></button>`).join('');
    box.querySelector('[data-gomsg]').textContent = `Round ${i + 1} of ${r.length}. Which one is different?`;
    box.querySelector('[data-gonext]').hidden = true; box.dataset.ready = '1'; box.dataset.won = '0';
  }
  function oddClick(t, box){
    const r = P(box.dataset.r), i = +box.dataset.i, rd = r[i], msg = box.querySelector('[data-gomsg]');
    if(t.dataset.gonext !== undefined){
      if(i + 1 < r.length){ box.dataset.i = i + 1; oddPaint(box); }
      else { box.dataset.i = 0; oddPaint(box); }
      return true;
    }
    const b = t.closest('[data-gopick]');
    if(b && box.dataset.won !== '1'){
      const n = +b.dataset.gopick;
      if(n === rd.odd){
        box.dataset.won = '1'; b.classList.add('ok');
        box.querySelectorAll('[data-gopick]').forEach(x => { if(x !== b) x.classList.add('dim'); });
        msg.textContent = rd.say; say(rd.say);
        const nx = box.querySelector('[data-gonext]'); nx.hidden = false; nx.textContent = i + 1 < r.length ? 'Next round' : 'Play again';
      } else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 450); msg.textContent = 'Look again. Which one is different?'; }
    }
    return true;
  }

  /* ---------- Called by the unit ---------- */
  G.click = (t, slide, deck) => {
    let el;
    if((el = t.closest('[data-gbingo]'))) return bingoClick(t, el);
    if(t.dataset.gnewcard !== undefined){ peekNew(t.closest('[data-gpeekbox]')); return true; }
    if(t.closest('[data-gpeek]')) return true;
    if((el = t.closest('[data-grounds]'))) return roundsClick(t, el);
    if((el = t.closest('.g-trow'))) return trainClick(t, el, deck);
    if((el = t.closest('[data-gmem]'))) return memClick(t, el);
    if((el = t.closest('[data-gcols]'))) return colsClick(t, el);
    if((el = t.closest('[data-gsort]'))) return sortClick(t, el, deck);
    if((el = t.closest('[data-gzoom]'))) return zoomClick(t, el);
    if((el = t.closest('[data-grace]'))) return raceClick(t, el);
    if((el = t.closest('[data-gdeck]'))) return deckClick(t, el);
    if((el = t.closest('[data-godd]'))) return oddClick(t, el);
    if((el = t.closest('[data-gmiss]'))) return missClick(t, el);
    if((el = t.closest('[data-gslots]'))) return slotsClick(t, el);
    if((el = t.closest('.g-srow'))) return spotClick(t, el, deck);
    if(t.closest('[data-ghold]')) return true;
    return false;
  };
  /* Show what this device already solved (the order game). */
  G.paint = slide => {
    slide.querySelectorAll('[data-godd]').forEach(b => { if(!b.dataset.ready) oddPaint(b); });
    const done = getS('train', []);
    G.paintSort(slide); G.paintSpot(slide);
    slide.querySelectorAll('.g-trow').forEach(row => {
      if(!done.includes(row.dataset.gt) || row.classList.contains('ok')) return;
      const bank = row.querySelector('.g-bank'), ans = row.querySelector('[data-gans]');
      row.dataset.target.split(' ').forEach(w => { const b = [...bank.children].find(x => x.textContent === w); if(b) ans.appendChild(b); });
      row.classList.add('ok');
    });
  };
  G.paintSpot = slide => {
    const done = getS('spot', []);
    slide.querySelectorAll('.g-srow').forEach(row => {
      if(!done.includes(row.dataset.gsp) || row.classList.contains('ok')) return;
      row.classList.add('ok'); const bad = +row.dataset.bad;
      if(bad >= 0){ const w = row.querySelectorAll('.g-sw')[bad]; if(w) w.classList.add('wrong'); }
      const fix = document.createElement('span'); fix.className = 'g-sfix'; fix.textContent = '✓ ' + row.dataset.fix; row.appendChild(fix);
    });
    slide.querySelectorAll('[data-gzoom]').forEach(zoomPaint);
  };
  G.paintSort = slide => {
    const done = getS('sort', []);
    slide.querySelectorAll('.g-sbank .g-scard').forEach(card => {
      if(!done.includes(card.dataset.gsid)) return;
      const col = card.closest('[data-gsort]').querySelector(`[data-gsb="${card.dataset.gsans}"]`);
      if(col) sortPlace(card, col);
    });
  };
  G.stop = () => { if(tick){ clearInterval(tick); tick = null; } peeking = null; holding = null; memLock = false; if(spinTimer){ clearInterval(spinTimer); spinTimer = null; } };
  window.Games = G;
})();
