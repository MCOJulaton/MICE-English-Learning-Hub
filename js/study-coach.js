/* Study coach: a small robot (Aj. Tina, the teacher, in a graduation cap) with a speech bubble that cheers a student on, for the "Last 14 days" card on the home
   page and on My Progress. The message depends on the study days:
     studied today, a long streak, a short streak, studied yesterday but not yet today, a streak that stopped, or never started.
   StudyCoach.mount(container, studyDays) puts the robot and bubble at the start of `container`.
   The words are in the teacher's voice ("I am proud of you"). To rename the character, change COACH below.
   Text is A1 English. Dates are Bangkok dates, the same as the study days. */
(function () {
  'use strict';
  const bkk = (ms) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);
  const addDay = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const diff = (a, b) => Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 86400e3);
  const COACH = 'Aj. Tina';
  const days = (n) => n + (n === 1 ? ' day' : ' days');

  /* -> { mood: 'cheer' | 'happy' | 'wave' | 'kind', title, sub } */
  function say(studyDays, today) {
    const set = new Set(studyDays || []);
    if (!set.size) return { mood: 'wave', title: 'Hi! I am ' + COACH + '.', sub: 'Open a unit today and start your streak!' };
    const countFrom = (start) => { let d = start, n = 0; while (set.has(d)) { n++; d = addDay(d, -1); } return n; };
    if (set.has(today)) {
      const n = countFrom(today);
      if (n >= 7) return { mood: 'cheer', title: 'Wow! ' + days(n) + ' in a row!', sub: 'You are a study star. I am so proud of you!' };
      if (n >= 3) return { mood: 'cheer', title: 'Great job!', sub: days(n) + ' in a row. I am proud of you!' };
      return { mood: 'happy', title: 'Great job!', sub: 'You studied today. I am proud of you. Do it again tomorrow!' };
    }
    const y = addDay(today, -1);
    if (set.has(y)) {
      const n = countFrom(y);
      return { mood: 'wave', title: 'Keep your streak!', sub: 'You studied ' + days(n) + ' in a row. Study today to make it ' + (n + 1) + '.' };
    }
    const last = Array.from(set).sort().pop(), gone = diff(today, last);
    if (gone >= 7) return { mood: 'kind', title: 'Welcome back!', sub: 'I missed you. Let us start again. Open a unit today.' };
    return { mood: 'kind', title: 'Your streak stopped. That is OK!', sub: 'Open a unit today. I believe in you.' };
  }

  /* The robot's face for each mood. */
  const FACE = {
    happy: '<path d="M29 37q4-6 8 0M43 37q4-6 8 0" stroke="#122A46" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 44q8 8 16 0" stroke="#122A46" stroke-width="3" fill="none" stroke-linecap="round"/>',
    cheer: '<path d="M29 37q4-6 8 0M43 37q4-6 8 0" stroke="#122A46" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M31 43q9 11 18 0z" fill="#122A46"/>',
    wave: '<circle cx="34" cy="36" r="3.4" fill="#122A46"/><circle cx="46" cy="36" r="3.4" fill="#122A46"/><path d="M33 44q7 6 14 0" stroke="#122A46" stroke-width="3" fill="none" stroke-linecap="round"/>',
    kind: '<circle cx="34" cy="36" r="3.4" fill="#122A46"/><circle cx="46" cy="36" r="3.4" fill="#122A46"/><path d="M35 45q5 3 10 0" stroke="#122A46" stroke-width="3" fill="none" stroke-linecap="round"/>'
  };
  function bot(mood) {
    const star = mood === 'cheer' ? '<path d="M71 34l2 5 5 .5-4 3.5 1.2 5-4.2-2.8-4.2 2.8 1.2-5-4-3.5 5-.5z" fill="#F4B93B"/><path d="M7 36l1.5 3.5 3.5.4-2.7 2.4.8 3.5-3.1-2-3.1 2 .8-3.5L2 40l3.5-.4z" fill="#F4B93B"/>' : '';
    return '<svg viewBox="0 0 80 80" class="coach-bot" aria-hidden="true" focusable="false">' +
      '<rect x="30" y="15" width="20" height="8" rx="2" fill="#122A46"/><polygon points="40,2 66,12 40,22 14,12" fill="#122A46"/><line x1="64" y1="12.5" x2="64" y2="25" stroke="#E2792E" stroke-width="2.6" stroke-linecap="round"/><circle cx="64" cy="27" r="3" fill="#E2792E"/>' +
      '<rect x="14" y="18" width="52" height="42" rx="13" fill="#0F6E6C"/><rect x="8" y="31" width="6" height="15" rx="3" fill="#122A46"/><rect x="66" y="31" width="6" height="15" rx="3" fill="#122A46"/>' +
      '<rect x="22" y="26" width="36" height="26" rx="9" fill="#F5F1E8"/>' + (FACE[mood] || FACE.happy) +
      '<rect x="27" y="62" width="26" height="11" rx="5" fill="#122A46"/>' + star + '</svg>';
  }

  function mount(container, studyDays) {
    if (!container) return;
    const old = container.querySelector(':scope > .coach'); if (old) old.remove();
    const m = say(studyDays, bkk(Date.now()));
    const box = document.createElement('div'); box.className = 'coach coach-' + m.mood;
    const fig = document.createElement('div'); fig.className = 'coach-fig'; fig.innerHTML = bot(m.mood);
    const who = document.createElement('div'); who.className = 'coach-name'; who.textContent = COACH; fig.appendChild(who);
    const bub = document.createElement('div'); bub.className = 'coach-bubble'; bub.setAttribute('role', 'status');
    const t = document.createElement('div'); t.className = 'coach-title'; t.textContent = m.title;
    const s = document.createElement('div'); s.className = 'coach-sub'; s.textContent = m.sub;
    bub.appendChild(t); bub.appendChild(s);
    box.appendChild(fig); box.appendChild(bub);
    const head = container.querySelector(':scope > h2');
    if (head && head.nextSibling) container.insertBefore(box, head.nextSibling); else container.insertBefore(box, container.firstChild);
  }
  window.StudyCoach = { mount, say };
})();
