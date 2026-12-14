/* ===================== LESSON SLIDES (English for Communication, Units 1 and 2) =====================
   One screen for everyone: the projector, phones and iPads show the same slides,
   and each person taps Next on their own device. The unit gives the slides
   (present.js) and what to record. Answers stay in the unit state on this device
   (getS and setS in app.js). Records are sent only after a student checks in.
   Keys: right/left arrows, space, Page Up/Down (presentation clickers), Home,
   End, F for full screen. */
(function(){
  'use strict';
  const h = s => esc(s);

  /* ----- Pieces a slide can use ----- */
  const W = {
    list: items => `<ol class="pr-steps">${items.map(s=>`<li>${h(s)}</li>`).join('')}</ol>`,
    clock: sec => `<div class="pr-timer" data-seconds="${sec}"><span class="pr-time">${fmtTime(sec)}</span><button type="button" class="pr-btn" data-timer="go">Start</button><button type="button" class="pr-btn ghost" data-timer="reset">Reset</button></div>`,
    /* A question: choose first, then "Show answer". options are HTML. */
    choices: (id, options, correct, cls, letters) => `<div class="pr-choices ${cls || ''}" data-q="${id}">${options.map((o,i)=>`<button type="button" class="pr-choice${i===correct ? ' key' : ''}" data-pick="${i}" aria-pressed="false">${letters === false ? '' : `<b>${'ABC'[i]}</b>`}<span>${o}</span></button>`).join('')}</div>`,
    reveal: () => '<div class="pr-row"><button type="button" class="pr-btn" data-reveal>Show answer</button></div>',
    done: (id, label) => `<button type="button" class="pr-btn pr-done" data-done="${id}" data-label="${h(label)}">${h(label)}</button>`,
    field: (key, label, placeholder, max) => `<label class="pr-field"><span>${h(label)}</span><input type="text" data-bind="${key}" placeholder="${h(placeholder || '')}" maxlength="${max || 30}" autocomplete="off"></label>`,
    rate: (key, items, scale) => `<div class="pr-rate">${items.map((c,i)=>`<div data-rate="${key}" data-i="${i}"><span>${h(c)}</span><div>${scale.map(s=>`<button type="button" data-pts="${s.v}" aria-pressed="false">${h(s.label)}</button>`).join('')}</div></div>`).join('')}</div>`,
    checks: (key, items) => `<div class="pr-checks">${items.map((c,i)=>`<button type="button" role="checkbox" aria-checked="false" data-check="${key}" data-i="${i}"><i>✓</i><span>${h(c)}</span></button>`).join('')}</div>`,
    /* Buttons that swap what the slide shows: <div data-view="name"> */
    tabs: items => `<div class="pr-row pr-tabs">${items.map(([id,label],i)=>`<button type="button" class="pr-btn ghost${i ? '' : ' on'}" data-tab="${id}" aria-pressed="${!i}">${h(label)}</button>`).join('')}</div>`
  };

  const answers = () => getS('ans', {});
  const answer = id => answers()[id] || {};
  const fields = () => getS('fields', {});
  const dones = () => getS('done', []);

  function create(cfg){
    let slides = null, index = 0, root = null, timer = null, audio = null, saidTimer = null;
    const REFRESH = '↻<span class="pr-lbl"> Refresh</span>';
    const slideKey = `${cfg.key}_slide`;
    const check = () => { if(cfg.check) cfg.check(); };

    function build(){
      if(slides) return slides;
      const out = [];
      cfg.build((part, title, body, extra) => out.push(Object.assign({part, title, body}, extra || {})), W);
      return (slides = out);
    }
    const current = () => root && root.querySelector('.pr-slide');

    function stopAll(){
      if(timer){ clearInterval(timer); timer = null; }
      if(audio){ audio.pause(); audio = null; }
      if(typeof stopSpeech === 'function') stopSpeech();
      if(cfg.stop) cfg.stop();
    }

    /* Wide screens (projector, laptop, iPad turned sideways): every slide is laid
       out on one 1600 x 760 canvas and scaled to fit, so it looks the same on all
       of them. Phones and upright tablets get the same slide in one column. */
    function fit(){
      if(!root) return;
      const a = document.activeElement;
      /* The on-screen keyboard changes the screen size. Do not rearrange while someone types. */
      if(a && root.contains(a) && /^(INPUT|TEXTAREA)$/.test(a.tagName)) return;
      const wide = root.clientWidth / root.clientHeight >= 1.25 && root.clientHeight >= 560;
      root.classList.toggle('wide', wide);
      const stage = root.querySelector('.pr-stage'), slide = current();
      if(slide) slide.style.transform = wide ? `translate(-50%,-50%) scale(${Math.min(stage.clientWidth / 1600, stage.clientHeight / 760)})` : '';
    }

    /* Show what this person already chose, typed and finished. */
    function paint(){
      const sl = current(); if(!sl) return;
      const all = answers(), qs = [...sl.querySelectorAll('[data-q]')];
      qs.forEach(q=>{
        const a = all[q.dataset.q] || {};
        q.classList.toggle('locked', !!a.done);
        q.querySelectorAll('[data-pick]').forEach(b=>{ const on = a.v === +b.dataset.pick; b.classList.toggle('pick', on); b.setAttribute('aria-pressed', on); b.disabled = !!a.done; });
      });
      const reveal = sl.querySelector('[data-reveal]');
      if(reveal && qs.length){
        const chosen = qs.every(q => (all[q.dataset.q] || {}).v !== undefined), done = qs.every(q => (all[q.dataset.q] || {}).done);
        sl.classList.toggle('shown', done);
        reveal.disabled = done || !chosen;
        reveal.textContent = done ? 'Answer shown' : chosen ? 'Show answer' : 'Choose first';
      }
      const finished = dones();
      sl.querySelectorAll('[data-done]').forEach(b=>{ const on = finished.includes(b.dataset.done); b.classList.toggle('on', on); b.textContent = on ? 'Done ✓' : b.dataset.label; });
      const f = fields();
      sl.querySelectorAll('[data-bind]').forEach(i=>{ if(document.activeElement !== i) i.value = f[i.dataset.bind] || ''; });
      sl.querySelectorAll('[data-rate]').forEach(row=>{ const v = getS(row.dataset.rate, {})[row.dataset.i]; row.querySelectorAll('[data-pts]').forEach(b=>{ const on = v === +b.dataset.pts; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }); });
      sl.querySelectorAll('[data-check]').forEach(b=> b.setAttribute('aria-checked', getS(b.dataset.check, []).includes(+b.dataset.i)));
      if(cfg.draw) cfg.draw(sl, api);
    }

    function who(){
      if(!root) return;
      const box = root.querySelector('.pr-who');
      box.innerHTML = Progress.studentName
        ? `<b>${h(Progress.firstName)}</b> <button type="button" class="pr-link student-switch-btn" data-nav="switch">Switch</button>`
        : '<button type="button" class="pr-link" data-nav="checkin">Check in</button>';
    }

    function show(i){
      stopAll();
      build();
      index = Math.max(0, Math.min(slides.length - 1, i));
      try{ sessionStorage.setItem(slideKey, String(index)); }catch(e){}
      setS('slide', index);
      const s = slides[index];
      const stage = root.querySelector('.pr-stage');
      stage.innerHTML = `<section class="pr-slide${s.tight ? ' tight' : ''}${s.cls ? ' ' + s.cls : ''}" aria-labelledby="prTitle"><h2 id="prTitle">${h(s.title)}</h2>${s.body}</section>`;
      stage.scrollTop = 0;
      if(document.activeElement && root.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) document.activeElement.blur();
      /* A unit with cfg.startOver gets a small "Start over" word on the first slide, for the next class. */
      if(index === 0 && cfg.startOver) stage.querySelector('.pr-slide').insertAdjacentHTML('beforeend', '<div class="pr-startover"><button type="button" class="pr-link" data-nav="startover">↻ Start over</button></div>');
      paint();
      fit();
      root.querySelector('.pr-count').textContent = `Slide ${index + 1} / ${slides.length}`;
      root.querySelector('[data-nav="prev"]').disabled = index === 0;
      root.querySelector('[data-nav="next"]').disabled = index === slides.length - 1;
      const fresh = root.querySelector('[data-nav="refresh"]');
      clearTimeout(saidTimer); fresh.innerHTML = REFRESH; fresh.hidden = s.part !== cfg.refreshPart;
      const lastOfPart = !slides[index + 1] || slides[index + 1].part !== s.part;
      root.querySelector('[data-nav="extra"]').hidden = !(lastOfPart && cfg.hasExtras && cfg.hasExtras(s.part));
      root.querySelectorAll('.pr-part').forEach((el, p)=>{
        const mine = slides.map((x,k)=>x.part===p ? k : -1).filter(k=>k>=0);
        const done = mine.filter(k=>k<=index).length / mine.length;
        el.querySelector('i').style.width = `${Math.round(done*100)}%`;
        el.classList.toggle('now', s.part === p);
      });
      if(index === slides.length - 1 && cfg.end) cfg.end(current());
    }

    function playAudio(button){
      if(typeof stopSpeech === 'function') stopSpeech();
      if(audio) audio.pause();
      const slide = current();
      audio = new Audio(button.dataset.audio);
      audio.addEventListener('ended', ()=>{
        const c = slide.querySelector('[data-count]'); if(!c) return;
        const n = (+c.dataset.n || 0) + 1; c.dataset.n = n; c.textContent = `Listened ${n} ${n===1 ? 'time' : 'times'}`;
      });
      /* If a recording cannot play, a button with data-fallback is read by the browser voice instead. */
      audio.play().catch(err=>{
        if(err && err.name === 'AbortError') return; /* stopped because another sound started */
        const c = slide.querySelector('[data-count]');
        if(c) c.textContent = 'The sound did not play. Tap again.';
        else if(button.dataset.fallback) speak(button.dataset.fallback);
      });
    }

    function runClock(t){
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
    /* For slides with two clock lengths (pairs and threes). */
    function setClock(sec){
      if(timer){ clearInterval(timer); timer = null; }
      const box = current().querySelector('.pr-timer'); box.dataset.seconds = sec; delete box.dataset.left; box.classList.remove('over');
      box.querySelector('.pr-time').textContent = fmtTime(+sec); box.querySelector('[data-timer="go"]').textContent = 'Start';
    }

    function onClick(e){
      const t = e.target.closest('button'); if(!t || !root.contains(t)) return;
      const sl = current(), d = t.dataset;
      if(d.nav){
        if(d.nav === 'prev') return show(index - 1);
        if(d.nav === 'next') return show(index + 1);
        if(d.nav === 'full') return fullScreen();
        if(d.nav === 'refresh') return clearPart();
        if(d.nav === 'startover') return startOver();
        if(d.nav === 'extra'){ hide(); return cfg.openExtras(slides[index].part); }
        if(d.nav === 'checkin' || d.nav === 'switch'){ stopAll(); return cfg.askCheckin(d.nav === 'switch'); }
        return;
      }
      if(d.part !== undefined) return show(slides.findIndex(x => x.part === +d.part));
      if(cfg.click && cfg.click(t, sl, api)) return;
      if(d.pick !== undefined){
        const id = t.closest('[data-q]').dataset.q, all = answers();
        if((all[id] || {}).done) return;
        all[id] = {v: +d.pick}; setS('ans', all); paint(); return;
      }
      if(d.reveal !== undefined){
        const qs = [...sl.querySelectorAll('[data-q]')];
        if(!qs.length){ const on = sl.classList.toggle('shown'); t.textContent = on ? 'Hide answer' : 'Show answer'; return; }
        const all = answers();
        qs.forEach(q=>{ all[q.dataset.q] = Object.assign({}, all[q.dataset.q], {done:true}); });
        setS('ans', all); check(); paint(); return;
      }
      if(d.done !== undefined){ const list = dones(); if(!list.includes(d.done)) setS('done', list.concat(d.done)); check(); paint(); return; }
      if(d.pts !== undefined){ const row = t.closest('[data-rate]'), v = getS(row.dataset.rate, {}); v[row.dataset.i] = +d.pts; setS(row.dataset.rate, v); check(); paint(); return; }
      if(d.check !== undefined){ const list = new Set(getS(d.check, [])), i = +d.i; if(list.has(i)) list.delete(i); else list.add(i); setS(d.check, [...list]); check(); paint(); return; }
      if(d.tab !== undefined){
        sl.querySelectorAll('[data-tab]').forEach(b=>{ const on = b === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        sl.querySelectorAll('[data-view]').forEach(v=>{ v.hidden = v.dataset.view !== d.tab; });
        return;
      }
      if(d.say !== undefined){
        if(audio) audio.pause();
        speak(d.say, d.pitch ? {pitch:+d.pitch} : {});
        const said = sl.querySelector('[data-said]'); if(said) said.textContent = d.say;
        t.classList.add('open'); return;
      }
      if(d.audio) return playAudio(t);
      if(d.secs){ setClock(d.secs); sl.querySelectorAll('[data-secs]').forEach(x=>x.classList.toggle('on', x === t)); return; }
      if(d.timer) return runClock(t);
    }

    function onInput(e){
      const el = e.target;
      if(el.dataset && el.dataset.bind){ const f = fields(); f[el.dataset.bind] = el.value; setS('fields', f); check(); }
      if(cfg.input) cfg.input(el, current());
    }

    function onKey(e){
      if(!root || root.hidden || document.body.classList.contains('pr-gate')) return;
      if(e.altKey || e.ctrlKey || e.metaKey) return;
      if(e.target.closest && e.target.closest('input, textarea, select')) return;
      const onControl = e.target.closest && e.target.closest('button, a');
      if(e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)){ e.preventDefault(); show(index + 1); }
      else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); show(index - 1); }
      else if(e.key === 'Home'){ e.preventDefault(); show(0); }
      else if(e.key === 'End'){ e.preventDefault(); show(slides.length - 1); }
      else if(e.key === 'f' || e.key === 'F'){ e.preventDefault(); fullScreen(); }
    }

    function fullScreen(){
      if(document.fullscreenElement) return document.exitFullscreen();
      if(root.requestFullscreen) root.requestFullscreen().catch(()=>{});
    }

    function mount(){
      if(root) return;
      root = document.createElement('div');
      root.className = 'pr';
      root.setAttribute('role','region'); root.setAttribute('aria-label', cfg.label);
      root.innerHTML = `
        <nav class="pr-progress" aria-label="Lesson parts" style="grid-template-columns:repeat(${cfg.parts.length},1fr)">${cfg.parts.map((p,i)=>`<button type="button" class="pr-part" data-part="${i}"><span>${p}</span><u><i></i></u></button>`).join('')}</nav>
        <div class="pr-stage"></div>
        <div class="pr-controls">
          <a class="pr-btn ghost" href="../index.html" aria-label="Exit to all units">✕<span class="pr-lbl"> Exit</span></a>
          ${document.documentElement.requestFullscreen ? '<button type="button" class="pr-btn ghost" data-nav="full">Full screen</button>' : ''}
          <button type="button" class="pr-btn ghost" data-nav="refresh" aria-label="Refresh: clear the listening answers" hidden></button>
          <span class="pr-who"></span>
          <span class="pr-count" aria-live="polite"></span>
          <button type="button" class="pr-btn ghost" data-nav="extra" hidden>Extra practice</button>
          <button type="button" class="pr-btn ghost" data-nav="prev" aria-label="Previous">←<span class="pr-lbl"> Previous</span></button>
          <button type="button" class="pr-btn" data-nav="next">Next →</button>
        </div>`;
      document.body.appendChild(root);
      root.addEventListener('click', onClick);
      root.addEventListener('input', onInput);
      root.addEventListener('focusout', ()=> setTimeout(fit, 250));
      document.addEventListener('keydown', onKey);
      window.addEventListener('resize', fit); document.addEventListener('fullscreenchange', fit);
    }

    /* Start (or come back to) the slides. sectionKey is the ?section= of a link. */
    function start(sectionKey){
      mount();
      build();
      root.hidden = false;
      document.body.classList.add('pr-open');
      let at = getS('slide', null);
      if(at === null){ try{ at = +sessionStorage.getItem(slideKey) || 0; }catch(e){ at = 0; } }
      const linked = sectionKey && cfg.sectionSlide ? slides.findIndex(s => cfg.sectionSlide(sectionKey, s)) : -1;
      who();
      show(linked >= 0 ? linked : at);
    }
    function hide(){ if(!root) return; stopAll(); if(document.fullscreenElement) document.exitFullscreen(); root.hidden = true; document.body.classList.remove('pr-open'); }
    function reset(){ try{ sessionStorage.removeItem(slideKey); }catch(e){} stopAll(); if(root){ root.querySelector('.pr-stage').innerHTML = ''; who(); } }

    /* "Refresh" shows on the listening slides. It clears the answers of every listening slide on this
       device, so the next class does not see them. Records that were already sent stay. */
    function clearPart(){
      const all = answers();
      slides.filter(s => s.part === cfg.refreshPart).forEach(s => (s.body.match(/data-q="[^"]+"/g) || []).forEach(m => { delete all[m.slice(8, -1)]; }));
      setS('ans', all);
      show(index);
      const b = root.querySelector('[data-nav="refresh"]');
      b.textContent = 'Refreshed ✓';
      saidTimer = setTimeout(()=>{ b.innerHTML = REFRESH; }, 1500);
    }

    /* The unit clears everything saved on this device (answers, check-in, slide). Records already sent stay. */
    function startOver(){
      cfg.startOver();
      try{ sessionStorage.removeItem(slideKey); }catch(e){}
      who(); show(0);
      const b = root.querySelector('[data-nav="startover"]');
      b.textContent = 'Cleared ✓';
      setTimeout(()=>{ b.textContent = '↻ Start over'; }, 2000);
    }

    /* A unit that offers two versions of a part makes the slides again and stays on this slide. */
    function rebuild(){ slides = null; show(index); }

    const api = {start, hide, reset, who, paint, check, setClock, answer, rebuild, count: () => build().length};
    return api;
  }

  window.LessonSlides = {create, answer};
})();
