/* Home page: a card under the big heading. Signed out: invites the student to sign in (and shows the "How to start" steps).
   Signed in: "Welcome back, Nick", a Continue button, and a short overview (four numbers, Aj. Tina's message, and a link to
   My Progress, which has the full record). The "How to start" steps are hidden for a signed-in student. The nickname comes from the small copy in
   localStorage, so the card appears at once; the numbers come from the student's own Firestore document (needs js/student-account.js). */
(function () {
  'use strict';
  const mount = document.getElementById('homeAcct');
  if (!mount || !window.HubAccount) return;
  const dash = document.getElementById('homeDash') || mount;
  const A = window.HubAccount;
  const COURSE = { mice: 'English for MICE', communication: 'English for Communication', wellness: 'English for Wellness Tourism', writing: 'Principles of English Writing', 'business-communication': 'Business Communication' };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const link = (cls, href, text) => { const a = el('a', cls, text); a.href = href; return a; };
  const unitName = (u) => { const m = u.match(/^unit-(\d+)$/); return m ? 'Unit ' + m[1] : u.replace(/-/g, ' ').replace(/\b[a-z]/g, (x) => x.toUpperCase()); };

  const steps = document.getElementById('homeStartSec');
  const showSteps = (on) => { if (steps) steps.hidden = !on; };
  const addDays = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const streakOf = (set, t) => { let d = set.has(t) ? t : addDays(t, -1), n = 0; while (set.has(d)) { n++; d = addDays(d, -1); } return n; };
  const tile = (num, label) => { const t = el('div', 'acct-tile'); t.appendChild(el('div', 'acct-tile-num', String(num))); t.appendChild(el('div', 'acct-tile-label', label)); return t; };
  /* The home page keeps it short: four numbers, Aj. Tina's message, and a link to the full record on My Progress. */
  function overview(p, units) {
    const box = el('div', 'home-dash');
    const todayStr = A.today(), set = new Set(p.studyDays || []);
    const raw = p.units || {};
    const t = typeof CoursePlan !== 'undefined' ? CoursePlan.totals(raw) : { finished: units.filter((u) => u.done).length, opened: units.length };
    const streak = streakOf(set, todayStr);
    const tiles = el('div', 'acct-tiles');
    tiles.appendChild(tile(set.size, set.size === 1 ? 'Day studied' : 'Days studied'));
    tiles.appendChild(tile(streak, streak === 1 ? 'Day in a row' : 'Days in a row'));
    tiles.appendChild(tile(t.opened, t.opened === 1 ? 'Unit opened' : 'Units opened'));
    tiles.appendChild(tile(t.finished, t.finished === 1 ? 'Unit finished' : 'Units finished'));
    box.appendChild(tiles);

    const card = el('div', 'acct-card home-coach');
    if (window.StudyCoach) StudyCoach.mount(card, p.studyDays || []);
    card.appendChild(link('acct-btn home-full', 'account/index.html', 'See my full progress'));
    box.appendChild(card);
    return box;
  }

  function signedOut() {
    showSteps(true);
    window.__hubProfile = null;
    window.dispatchEvent(new CustomEvent('hub-profile', { detail: null }));
    if (dash !== mount) dash.textContent = '';
    mount.textContent = '';
    const box = el('div', 'home-acct');
    const txt = el('div', 'home-acct-txt');
    txt.appendChild(el('div', 'home-acct-eyebrow', 'MY PROGRESS'));
    txt.appendChild(el('div', 'home-acct-title', 'Sign in to your study page'));
    txt.appendChild(el('p', 'home-acct-sub', 'Use your university Google account. See the days you studied and the units you finished.'));
    box.appendChild(txt);
    const act = el('div', 'home-acct-act');
    act.appendChild(link('home-acct-btn', 'account/index.html', 'Sign in'));
    act.appendChild(el('span', 'home-acct-note', 'You can still open every unit without signing in.'));
    box.appendChild(act);
    mount.appendChild(box);
  }

  function signedIn(c, p) {
    showSteps(false);
    mount.textContent = '';
    const box = el('div', 'home-acct in');
    const txt = el('div', 'home-acct-txt');
    txt.appendChild(el('div', 'home-acct-eyebrow', 'MY PROGRESS'));
    txt.appendChild(el('div', 'home-acct-title', 'Welcome back, ' + (c.nickname || c.firstName || 'friend') + '!'));
    let sub = ' ';
    let latest = null;
    if (p) {
      const units = Object.keys(p.units || {}).map((k) => { const i = k.indexOf('__'); const v = p.units[k] || {}; return { course: k.slice(0, i), unit: k.slice(i + 2), last: Number(v.last) || 0, done: !!v.done }; });
      const days = new Set(p.studyDays || []).size, fin = units.filter((u) => u.done).length;
      sub = days + (days === 1 ? ' day studied' : ' days studied') + ' · ' + fin + (fin === 1 ? ' unit finished' : ' units finished');
      latest = units.sort((a, b) => b.last - a.last)[0] || null;
    }
    txt.appendChild(el('p', 'home-acct-sub', sub));
    box.appendChild(txt);
    const act = el('div', 'home-acct-act');
    if (latest) act.appendChild(link('home-acct-btn', 'courses/' + latest.course + '/' + latest.unit + '/index.html', (latest.done ? 'Open again: ' : 'Continue: ') + unitName(latest.unit) + (COURSE[latest.course] ? ' (' + COURSE[latest.course].replace('English for ', '') + ')' : '')));
    act.appendChild(link('home-acct-btn ghost', 'account/index.html', 'My Progress'));
    box.appendChild(act);
    mount.appendChild(box);
    if (p) {
      const units = Object.keys(p.units || {}).map((k) => { const i = k.indexOf('__'); const v = p.units[k] || {}; return { course: k.slice(0, i), unit: k.slice(i + 2), last: Number(v.last) || 0, done: !!v.done }; });
      dash.textContent = '';
      dash.appendChild(overview(p, units));
      window.__hubProfile = p;
      window.dispatchEvent(new CustomEvent('hub-profile', { detail: p }));
    }
  }

  const c = A.cached();
  if (!c) { signedOut(); return; }
  showSteps(false);
  signedIn(c, null);
  /* Check that the sign-in is still alive; if the session ended, go back to the invitation. */
  A.currentUser().then((u) => {
    if (!u) { A.clearCache(); signedOut(); return null; }
    return A.getProfile().then((p) => { if (p) { A.setCache(p); signedIn(A.cached() || c, p); } else { A.clearCache(); signedOut(); } });
  }).catch(() => { /* offline or blocked: keep the quick card */ });
})();
