/* Home page: "Due Now" (the next assignment deadlines) and a month calendar.
   Deadlines come from COURSE_CATALOG (js/course-catalog.js) and are overridden live by the teacher's Deadlines screen
   (js/deadlines.js fires 'deadlines-updated'). Only assignments that have a date are shown; a blank date stays hidden.
   Each item has "Add to Google Calendar" (a plain link, no sign-in or permission needed) and an .ics file for Apple and
   Outlook calendars. The calendar marks due dates (orange) and, for a signed-in student, the days they studied (teal):
   js/home-account.js sends them in a 'hub-profile' event. Dates and times are Bangkok time.
   A signed-in student sees only the courses they chose (profile.courses, kept in the small localStorage copy); they can
   switch to "Show all courses". A student who is signed out, or has not chosen courses, gets filter buttons (All, MICE...). */
(function () {
  'use strict';
  const mount = document.getElementById('homeDue');
  if (!mount) return;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const bkk = (ms) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);
  const todayStr = () => bkk(Date.now());
  const dayDiff = (a, b) => Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 86400e3);
  const addDay = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const compact = (d) => d.replace(/-/g, '');
  const nice = (d) => { const x = new Date(d + 'T00:00:00Z'); return DOW[x.getUTCDay()] + ', ' + SHORT[x.getUTCMonth()] + ' ' + x.getUTCDate(); };

  function dueMs(a) {
    let t = '23:59';
    const m = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(a.dueTimeNote || '');
    if (m) { let h = Number(m[1]) % 12; if (/pm/i.test(m[3])) h += 12; t = String(h).padStart(2, '0') + ':' + m[2]; }
    return Date.parse(a.dueDate + 'T' + t + ':00+07:00');
  }
  function collect() {
    const out = [];
    if (typeof COURSE_CATALOG === 'undefined') return out;
    COURSE_CATALOG.forEach((c) => c.units.forEach((u) => {
      const a = u.assignment;
      if (a && a.dueDate && !isNaN(dueMs(a))) out.push({ a, course: c.course, cid: c.courseId, ms: dueMs(a) });
    }));
    return out.sort((x, y) => x.ms - y.ms);
  }

  /* ---------- which courses to show ---------- */
  const FKEY = 'hub_due_filter';
  const myCourses = () => { const c = window.HubAccount && HubAccount.cached(); return (c && c.courses) || []; };
  const signedIn = () => !!(window.HubAccount && HubAccount.cached());
  let mode = null, chose = false; /* 'mine', 'all', or a course id */
  function currentMode() {
    if (mode === null) {
      if (myCourses().length) mode = 'mine';
      else { let v = 'all'; try { v = localStorage.getItem(FKEY) || 'all'; } catch (e) { /* ignore */ } mode = v === 'mine' ? 'all' : v; }
    }
    return mode;
  }
  function setMode(m) { mode = m; chose = true; if (m !== 'mine') { try { localStorage.setItem(FKEY, m); } catch (e) { /* ignore */ } } render(); }
  /* entry is 'mice:TBM' (course and group), 'mice' (whole course) or a chip id. An assignment with a `groups` list in the
     catalog (for example groups: ['TBM']) is for those groups only; without it, it is for every group of the course. */
  function allowed(it, entry) {
    const [id, g] = entry.split(':');
    if (it.cid !== id) return false;
    const ag = it.a.groups;
    return !ag || !g || ag.includes(g);
  }
  function visible() {
    const m = currentMode(), mine = myCourses();
    return collect().filter((it) => (m === 'all' ? true : (m === 'mine' ? mine.some((e) => allowed(it, e)) : allowed(it, m))));
  }
  const courseName = (entry) => {
    const [id, g] = entry.split(':'), h = (window.HubAccount ? HubAccount.COURSE_LIST : []).find((c) => c[0] === id);
    return (h ? h[1].replace('English for ', '') : id) + (g ? ' (' + g + ')' : '');
  };

  /* ---------- calendar links ---------- */
  const absUrl = (it) => location.origin + '/' + (it.a.detailUrl || 'assignments/index.html').replace(/^\//, '');
  function googleLink(it) {
    const d = it.a.dueDate, note = it.a.dueTimeNote ? ' at ' + it.a.dueTimeNote : '';
    const q = new URLSearchParams({
      action: 'TEMPLATE', text: 'DUE: ' + it.a.title, dates: compact(d) + '/' + compact(addDay(d, 1)),
      details: it.course + '. Due ' + nice(d) + note + '.\nOpen the assignment: ' + absUrl(it), ctz: 'Asia/Bangkok'
    });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }
  function icsEscape(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function downloadIcs(it) {
    const d = it.a.dueDate, stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//English Learning Hub//EN', 'BEGIN:VEVENT',
      'UID:' + it.a.id + '-' + compact(d) + '@english-learning-hub', 'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + compact(d), 'DTEND;VALUE=DATE:' + compact(addDay(d, 1)),
      'SUMMARY:' + icsEscape('DUE: ' + it.a.title),
      'DESCRIPTION:' + icsEscape(it.course + '. Due ' + nice(d) + (it.a.dueTimeNote ? ' at ' + it.a.dueTimeNote : '') + '.\nOpen the assignment: ' + absUrl(it)),
      'BEGIN:VALARM', 'TRIGGER:-PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:Due tomorrow', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    a.download = it.a.id + '.ics'; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Due Now ---------- */
  function controls() {
    const box = el('div', 'due-controls'), m = currentMode(), mine = myCourses();
    if (m === 'mine' || (signedIn() && mine.length)) {
      box.appendChild(el('span', 'due-mine', m === 'mine' ? 'Your courses: ' + mine.map(courseName).join(', ') : 'All courses'));
      const t = el('button', 'due-link', m === 'mine' ? 'Show all courses' : 'Show my courses'); t.type = 'button';
      t.addEventListener('click', () => setMode(m === 'mine' ? 'all' : 'mine')); box.appendChild(t);
      return box;
    }
    if (signedIn()) {
      const a = el('a', 'due-link', 'Choose your courses'); a.href = 'account/index.html';
      box.appendChild(el('span', 'due-mine', 'Showing every course. ')); box.appendChild(a); box.appendChild(el('span', 'due-mine', ' to see only yours.'));
      box.appendChild(el('br'));
    }
    const chips = el('div', 'due-chips');
    const chipList = [['all', 'All']];
    ['mice', 'communication', 'wellness'].forEach((id) => {
      const groups = (window.HubAccount && HubAccount.groupsOf(id)) || [];
      if (groups.length) groups.forEach((g) => chipList.push([id + ':' + g, courseName(id + ':' + g).replace(' (', ' ').replace(')', '')]));
      else chipList.push([id, courseName(id)]);
    });
    chipList.forEach(([id, name]) => {
      const b = el('button', 'due-filter' + (m === id ? ' on' : ''), name); b.type = 'button'; b.setAttribute('aria-pressed', String(m === id));
      b.addEventListener('click', () => setMode(id)); chips.appendChild(b);
    });
    box.appendChild(chips);
    return box;
  }

  function when(it) {
    const diff = dayDiff(it.a.dueDate, todayStr());
    const date = nice(it.a.dueDate) + (it.a.dueTimeNote ? ' \u00B7 ' + it.a.dueTimeNote : '');
    if (diff <= 0) return { label: 'Due today', date, hot: true };
    if (diff === 1) return { label: 'Due tomorrow', date, hot: true };
    if (diff <= 6) return { label: 'Due in ' + diff + ' days', date, hot: false };
    return { label: 'Due ' + SHORT[Number(it.a.dueDate.slice(5, 7)) - 1] + ' ' + Number(it.a.dueDate.slice(8, 10)), date, hot: false };
  }
  function dueNow() {
    const card = el('div', 'due-card');
    const head = el('div', 'due-head');
    head.appendChild(el('h2', 'home-h2', 'Due Now'));
    const all = el('a', 'due-all', 'See all assignments'); all.href = 'assignments/index.html'; head.appendChild(all);
    card.appendChild(head);
    card.appendChild(controls());
    const items = visible().filter((it) => it.ms >= Date.now()).slice(0, 5);
    if (!items.length) {
      const empty = el('div', 'due-empty');
      empty.appendChild(el('div', 'due-empty-title', 'Nothing is due right now'));
      empty.appendChild(el('p', null, currentMode() === 'mine' ? 'There is no deadline for your classes at the moment. New assignments will show here.' : 'There is no deadline at the moment. New assignments will show here.'));
      card.appendChild(empty);
      return card;
    }
    const ul = el('ul', 'due-list');
    items.forEach((it) => {
      const w = when(it), li = el('li', 'due-item' + (w.hot ? ' hot' : ''));
      const top = el('div', 'due-top');
      const info = el('div', 'due-info');
      const t = el('a', 'due-title', it.a.title); t.href = (it.a.detailUrl || 'assignments/index.html').replace(/^\//, ''); info.appendChild(t);
      info.appendChild(el('div', 'due-course', it.course));
      top.appendChild(info);
      top.appendChild(el('span', 'due-chip' + (w.hot ? ' hot' : ''), w.label));
      li.appendChild(top);
      li.appendChild(el('div', 'due-date', w.date));
      const act = el('div', 'due-act');
      const g = el('a', 'due-btn', 'Add to Google Calendar'); g.href = googleLink(it); g.target = '_blank'; g.rel = 'noopener'; act.appendChild(g);
      const ics = el('button', 'due-link', 'Other calendars (.ics)'); ics.type = 'button'; ics.addEventListener('click', () => downloadIcs(it)); act.appendChild(ics);
      li.appendChild(act);
      ul.appendChild(li);
    });
    card.appendChild(ul);
    return card;
  }

  /* ---------- Calendar ---------- */
  let studied = new Set();
  let view = { y: Number(todayStr().slice(0, 4)), m: Number(todayStr().slice(5, 7)) - 1 };
  let picked = '';
  function calendar() {
    const card = el('div', 'cal-card');
    const head = el('div', 'cal-head');
    const prev = el('button', 'cal-nav', '\u2039'); prev.type = 'button'; prev.setAttribute('aria-label', 'Previous month');
    const next = el('button', 'cal-nav', '\u203A'); next.type = 'button'; next.setAttribute('aria-label', 'Next month');
    prev.addEventListener('click', () => { view.m--; if (view.m < 0) { view.m = 11; view.y--; } picked = ''; render(); });
    next.addEventListener('click', () => { view.m++; if (view.m > 11) { view.m = 0; view.y++; } picked = ''; render(); });
    head.appendChild(prev); head.appendChild(el('h2', 'cal-title', MONTHS[view.m] + ' ' + view.y)); head.appendChild(next);
    card.appendChild(head);

    const byDay = {};
    visible().forEach((it) => { (byDay[it.a.dueDate] = byDay[it.a.dueDate] || []).push(it); });
    const grid = el('div', 'cal-grid');
    DOW.forEach((d) => grid.appendChild(el('div', 'cal-dow', d[0])));
    const first = new Date(Date.UTC(view.y, view.m, 1)), lead = first.getUTCDay(), days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    for (let i = 0; i < lead; i++) grid.appendChild(el('div', 'cal-cell empty'));
    const today = todayStr();
    for (let d = 1; d <= days; d++) {
      const ds = view.y + '-' + String(view.m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const due = byDay[ds] || [];
      const c = el(due.length ? 'button' : 'div', 'cal-cell' + (studied.has(ds) ? ' studied' : '') + (due.length ? ' due' : '') + (ds === today ? ' today' : '') + (ds === picked ? ' picked' : ''));
      c.appendChild(el('span', 'cal-n', String(d)));
      if (due.length) {
        c.appendChild(el('span', 'cal-dot'));
        c.type = 'button'; c.setAttribute('aria-label', nice(ds) + ': ' + due.length + (due.length === 1 ? ' assignment due' : ' assignments due'));
        c.addEventListener('click', () => { picked = picked === ds ? '' : ds; render(); });
      }
      grid.appendChild(c);
    }
    card.appendChild(grid);

    const legend = el('div', 'cal-legend');
    const l1 = el('span'); l1.appendChild(el('i', 'cal-key due')); l1.appendChild(document.createTextNode(' Due date')); legend.appendChild(l1);
    if (studied.size) { const l2 = el('span'); l2.appendChild(el('i', 'cal-key study')); l2.appendChild(document.createTextNode(' You studied')); legend.appendChild(l2); }
    card.appendChild(legend);

    if (picked && byDay[picked]) {
      const box = el('div', 'cal-picked');
      box.appendChild(el('b', null, nice(picked)));
      byDay[picked].forEach((it) => box.appendChild(el('div', 'cal-picked-item', it.a.title + ' (' + it.course.replace('English for ', '') + ')')));
      card.appendChild(box);
    }
    return card;
  }

  function render() {
    mount.textContent = '';
    const row = el('div', 'due-row');
    row.appendChild(dueNow());
    row.appendChild(calendar());
    mount.appendChild(row);
  }

  render();
  window.addEventListener('deadlines-updated', render);
  window.addEventListener('hub-classes', render); /* the teacher's group list arrived (for the filter buttons) */
  if (window.HubAccount) HubAccount.loadClasses(false).catch(() => {});
  window.addEventListener('hub-profile', (e) => {
    studied = new Set((e.detail && e.detail.studyDays) || []);
    if (!chose) mode = null; /* the profile may have brought the chosen courses */
    render();
  });
  /* If the profile arrived before this file ran. */
  if (window.__hubProfile) { studied = new Set(window.__hubProfile.studyDays || []); render(); }
})();
