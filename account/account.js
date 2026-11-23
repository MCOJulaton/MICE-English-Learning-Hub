/* My Progress page. Uses js/student-account.js (window.HubAccount) for sign-in and the student's own document.
   On localhost only, ?demo=out | form | in shows each screen with made-up data and no sign-in. */
(function () {
  'use strict';
  const A = window.HubAccount;
  const $ = (id) => document.getElementById(id);
  const VIEWS = ['vLoading', 'vError', 'vOut', 'vForm', 'vProg'];
  const demo = A.isLocal ? new URLSearchParams(location.search).get('demo') : null;

  const COURSES = [
    ['mice', 'English for MICE'], ['communication', 'English for Communication'], ['wellness', 'English for Wellness Tourism'],
    ['writing', 'Principles of English Writing'], ['business-communication', 'Business Communication']
  ];
  const SPECIAL = {
    'integrated-email-lesson': 'Integrated Email Lesson', 'listening-challenge': 'Listening Challenge', 'guest-journey': 'Guest Journey'
  };
  const decode = (s) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };

  /* "Your class": the student types the class code the teacher gave (for example TBM-7K2Q). The code is checked at once
     against the teacher's list (js/student-account.js, resolveClass) and turns into the course and group, for example
     'mice:TBM'. A student with no code can choose a course from a drop-down instead (course only, no group). A student
     who takes more than one course adds another row. `selected` is the saved list, for example ['mice:TBM', 'wellness']. */
  const courseLabel = (entry) => {
    const [id, g] = String(entry).split(':'), h = A.COURSE_LIST.find((c) => c[0] === id);
    return (h ? h[1] : id) + (g ? ' (' + g + ')' : '');
  };
  function buildChecks(box, selected) {
    box.textContent = '';
    const rows = el('div', 'acct-rows'), add = el('button', 'acct-add', '+ Add another course');
    add.type = 'button';
    box.appendChild(rows); box.appendChild(add);

    function sync() {
      const n = rows.children.length;
      Array.from(rows.children).forEach((r) => { r.querySelector('.acct-x').hidden = n < 2; });
      add.hidden = n >= A.COURSE_LIST.length;
    }
    function addRow(entry) {
      const row = el('div', 'acct-crow');
      const main = el('div', 'acct-crow-main'), msg = el('p', 'acct-code-msg'), sw = el('button', 'acct-switch'), x = el('button', 'acct-x', '\u00D7');
      sw.type = 'button'; x.type = 'button'; x.setAttribute('aria-label', 'Remove this course');
      row.dataset.entry = ''; row._p = null;
      row.appendChild(main); row.appendChild(msg); row.appendChild(sw);
      main.appendChild(el('div', 'acct-slot')); main.appendChild(x);
      const slot = main.firstChild;

      function note(text, cls) { msg.textContent = text || ''; msg.className = 'acct-code-msg' + (cls ? ' ' + cls : ''); msg.hidden = !text; }
      function mode(m) {
        row.dataset.mode = m; slot.textContent = ''; row.dataset.entry = ''; note('');
        if (m === 'done') { slot.appendChild(el('div', 'acct-done', courseLabel(entry))); row.dataset.entry = entry; sw.hidden = true; return; }
        sw.hidden = false;
        if (m === 'code') {
          const inp = document.createElement('input'); inp.type = 'text'; inp.className = 'acct-code'; inp.maxLength = 24; inp.autocomplete = 'off';
          inp.setAttribute('autocapitalize', 'characters'); inp.setAttribute('aria-label', 'Class code'); inp.placeholder = 'Class code, example: TBM-7K2Q';
          let t = null;
          const check = () => {
            clearTimeout(t); row.dataset.entry = '';
            const v = inp.value.trim();
            if (!v) { note(''); row._p = null; return; }
            note('Checking...');
            const mine = row._p = A.resolveClass(v).then((hit) => {
              if (row._p !== mine) return;
              if (!hit) { note('We cannot find this code. Check it, or ask your teacher.', 'bad'); return; }
              row.dataset.entry = hit.course + (hit.group ? ':' + hit.group : '');
              note('\u2713 ' + courseLabel(row.dataset.entry), 'ok');
            }).catch(() => { if (row._p === mine) note('We could not check the code. Check your internet, or choose a course instead.', 'bad'); });
          };
          inp.addEventListener('input', () => { row.dataset.entry = ''; note(''); clearTimeout(t); t = setTimeout(check, 450); });
          inp.addEventListener('blur', check);
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
          slot.appendChild(inp); sw.textContent = 'I do not have a code';
        } else {
          const cs = document.createElement('select'); cs.className = 'acct-select'; cs.setAttribute('aria-label', 'Course');
          cs.appendChild(new Option('Choose your course', ''));
          A.COURSE_LIST.forEach(([id, name]) => cs.appendChild(new Option(name, id)));
          cs.addEventListener('change', () => { row.dataset.entry = cs.value; });
          slot.appendChild(cs); sw.textContent = 'I have a class code';
          note('Ask your teacher for your class code. With a code you see only the work for your group.');
        }
      }
      sw.addEventListener('click', () => mode(row.dataset.mode === 'code' ? 'course' : 'code'));
      x.addEventListener('click', () => { row.remove(); sync(); });
      rows.appendChild(row);
      mode(entry ? 'done' : 'code');
      sync();
    }
    add.addEventListener('click', () => addRow(''));
    const have = A.cleanCourses(selected);
    (have.length ? have : ['']).forEach(addRow);
    A.loadClasses(false).catch(() => {});
  }
  /* Waits for any code still being checked. -> { list: ['mice:TBM', ...], problem: '' or a short message } */
  async function picked(box) {
    const rows = Array.from(box.querySelectorAll('.acct-crow'));
    await Promise.all(rows.map((r) => r._p).filter(Boolean));
    const list = []; let problem = '';
    rows.forEach((r) => {
      if (r.dataset.entry) { list.push(r.dataset.entry); return; }
      const inp = r.querySelector('.acct-code');
      if (inp && inp.value.trim() && !problem) problem = 'Check your class code, or choose a course instead.';
    });
    return { list: A.cleanCourses(list), problem };
  }

  function show(id) { VIEWS.forEach((v) => { $(v).hidden = v !== id; }); window.scrollTo(0, 0); }
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(node, text) { node.textContent = text || ''; node.hidden = !text; }

  /* ---------- Start ---------- */
  async function start() {
    show('vLoading');
    if (demo) return startDemo();
    let user;
    try { user = await A.currentUser(); }
    catch (e) { return fail('We could not load the sign in. Check your internet and try again.'); }
    if (!user) { A.clearCache(); return showOut(); }
    return afterSignIn(user);
  }
  function fail(text) { $('errText').textContent = text; show('vError'); }

  async function afterSignIn(user) {
    show('vLoading');
    let p;
    try { p = await A.getProfile(); }
    catch (e) {
      if (e.status === 403) return fail('Your account is not ready yet. Please tell your teacher.');
      return fail('We could not open your page. Check your internet and try again.');
    }
    if (!p) return showForm(user);
    A.setCache(p);
    showProgress(p);
  }

  /* ---------- Signed out ---------- */
  function showOut() {
    $('inAppWarn').hidden = !A.inAppBrowser();
    say($('outMsg'), '');
    $('btnGoogle').disabled = false; $('btnGoogleTxt').textContent = 'Sign in with Google';
    show('vOut');
  }
  $('btnGoogle').addEventListener('click', async () => {
    if (demo) return;
    const b = $('btnGoogle'); b.disabled = true; $('btnGoogleTxt').textContent = 'Opening Google...'; say($('outMsg'), '');
    try {
      const user = await A.signIn();
      afterSignIn(user);
    } catch (e) {
      b.disabled = false; $('btnGoogleTxt').textContent = 'Sign in with Google';
      const c = (e && e.code) || '';
      say($('outMsg'),
        c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request' ? 'The Google window was closed. Press the button to try again.'
        : c === 'auth/popup-blocked' ? 'Your browser blocked the Google window. Allow pop-ups for this site, then try again.'
        : c === 'auth/network-request-failed' ? 'No internet. Check your connection and try again.'
        : c === 'auth/unauthorized-domain' || c === 'auth/operation-not-allowed' ? 'Sign in is not ready on this page yet. Please tell your teacher.'
        : 'Sign in did not work. Please try again.');
    }
  });
  $('errRetry').addEventListener('click', start);

  document.addEventListener('click', async (e) => {
    if (!e.target.closest('[data-signout]')) return;
    if (!demo) { try { await A.signOut(); } catch (x) { A.clearCache(); } }
    showOut();
  });

  /* ---------- First time: profile form ---------- */
  function showForm(user) {
    $('formEmail').textContent = (user && user.email) || '';
    const local = ((user && user.email) || '').split('@')[0];
    if (/^[0-9]{6,15}$/.test(local) && !$('fId').value) $('fId').value = local;
    buildChecks($('fCourses'), []);
    ['eFirst', 'eLast', 'eNick', 'eId', 'eOk', 'eCourses', 'formMsg'].forEach((id) => say($(id), ''));
    show('vForm');
  }
  $('profileForm').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const first = A.cleanName($('fFirst').value), last = A.cleanName($('fLast').value), nick = A.cleanName($('fNick').value);
    const id = $('fId').value.trim();
    const eF = A.checkName(first, 'first name'), eL = A.checkName(last, 'last name'), eN = A.checkName(nick, 'nickname'), eI = A.checkStudentId(id);
    say($('eFirst'), eF); say($('eLast'), eL); say($('eNick'), eN); say($('eId'), eI);
    const pk = await picked($('fCourses')), courses = pk.list;
    say($('eCourses'), pk.problem || (courses.length ? '' : 'Please type your class code, or choose a course.'));
    say($('eOk'), $('fOk').checked ? '' : 'Please check the box.'); say($('formMsg'), '');
    if (eF || eL || eN || eI || !courses.length || pk.problem || !$('fOk').checked) { const bad = document.querySelector('#profileForm .acct-err:not([hidden])'); if (bad) bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    const b = $('btnSave'); b.disabled = true; b.textContent = 'Saving...';
    try {
      if (demo) { await new Promise((r) => setTimeout(r, 400)); return showProgress(sample({ firstName: first, lastName: last, nickname: nick, studentId: id, courses })); }
      showProgress(await A.createProfile({ firstName: first, lastName: last, nickname: nick, studentId: id, courses }));
    } catch (e) {
      say($('formMsg'),
        e && e.code === 'taken' ? 'This Student ID is already used by another account. Check your number. If it is yours, tell your teacher.'
        : e && e.status === 403 ? 'We could not save. Please tell your teacher.'
        : 'We could not save. Check your internet and try again.');
    } finally { b.disabled = false; b.textContent = 'Save and start'; }
  });

  /* ---------- My Progress ---------- */
  function addDays(dayStr, n) { const d = new Date(dayStr + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function streakOf(set, todayStr) {
    let d = set.has(todayStr) ? todayStr : addDays(todayStr, -1), n = 0;
    while (set.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function unitTitle(course, unit) {
    const hit = typeof findCatalogUnit === 'function' ? findCatalogUnit(course, unit) : null;
    if (hit && hit.unit.unit) return decode(hit.unit.unit);
    const m = unit.match(/^unit-(\d+)$/);
    return m ? 'Unit ' + m[1] : (SPECIAL[unit] || unit);
  }
  function unitOrder(u) { const m = u.match(/^unit-(\d+)$/); return m ? Number(m[1]) : 1000; }
  const unitHref = (course, unit) => '../courses/' + course + '/' + unit + '/index.html';

  function tile(num, label, sub) {
    const t = el('div', 'acct-tile');
    t.appendChild(el('div', 'acct-tile-num', String(num)));
    t.appendChild(el('div', 'acct-tile-label', label));
    if (sub) t.appendChild(el('div', 'acct-tile-sub', sub));
    return t;
  }
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const nice = (d) => { const x = new Date(d + 'T00:00:00Z'); return MON[x.getUTCMonth()] + ' ' + x.getUTCDate(); };
  const msDay = (ms) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);
  function bestStreak(days) {
    const a = Array.from(new Set(days)).sort(); let best = 0, cur = 0, prev = '';
    a.forEach((d) => { cur = prev && addDays(prev, 1) === d ? cur + 1 : 1; if (cur > best) best = cur; prev = d; });
    return best;
  }
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);

  /* One course: a title, "4 of 15 units finished", a strip with one block per slot, and (opened) every unit of the course. */
  function courseCard(sum, group, open) {
    const card = el('details', 'acct-card acct-course'); if (open) card.open = true;
    const head = el('summary', 'acct-course-sum');
    const top = el('div', 'acct-course-top');
    top.appendChild(el('h2', 'acct-h2', sum.name + (group ? ' (' + group + ')' : '')));
    top.appendChild(el('span', 'acct-course-count', sum.finished + ' of ' + sum.total + ' units finished'));
    head.appendChild(top);
    const seg = el('div', 'acct-seg'); seg.setAttribute('role', 'img'); seg.setAttribute('aria-label', sum.finished + ' of ' + sum.total + ' units finished');
    sum.slots.forEach((sl) => { const b = el('span', 'acct-seg-b ' + sl.state); b.style.flexGrow = String(sl.span); b.title = sl.label; seg.appendChild(b); });
    head.appendChild(seg);
    const key = el('div', 'acct-seg-key');
    [['done', 'Finished'], ['open', 'Opened'], ['todo', 'Not started'], ['soon', 'Not open yet']].forEach(([c, t]) => { const k = el('span'); k.appendChild(el('i', 'acct-seg-b ' + c)); k.appendChild(document.createTextNode(' ' + t)); key.appendChild(k); });
    head.appendChild(key);
    card.appendChild(head);

    function row(r) {
      const li = el('li');
      const linked = r.unit && r.state !== 'soon';
      const box = linked ? el('a', 'acct-unit') : el('div', 'acct-unit soon'); if (linked) box.href = unitHref(sum.course, r.unit);
      box.appendChild(el('span', 'acct-unit-name', r.label));
      const text = r.state === 'done' ? 'Finished ' + nice(r.done) : r.state === 'open' ? 'Opened ' + nice(msDay(r.last)) : r.state === 'todo' ? 'Not started' : 'Not open yet';
      box.appendChild(el('span', 'acct-chip ' + r.state, text));
      li.appendChild(box); return li;
    }
    const ul = el('ul', 'acct-units'); sum.slots.forEach((r) => ul.appendChild(row(r))); card.appendChild(ul);
    if (sum.extras.length) {
      card.appendChild(el('h3', 'acct-h3', 'Extra lessons'));
      card.appendChild(el('p', 'acct-small', 'These do not count in the ' + sum.total + ' units.'));
      const ex = el('ul', 'acct-units'); sum.extras.forEach((r) => ex.appendChild(row(r))); card.appendChild(ex);
    }
    return card;
  }

  /* Study calendar: one month at a time, study days in teal. */
  let calMonth = null;
  function drawCalendar(set, todayStr) {
    if (!calMonth) calMonth = { y: Number(todayStr.slice(0, 4)), m: Number(todayStr.slice(5, 7)) - 1 };
    $('calTitle').textContent = MONTHS[calMonth.m] + ' ' + calMonth.y;
    const grid = $('calGrid'); grid.textContent = '';
    'SMTWTFS'.split('').forEach((d) => grid.appendChild(el('div', 'mcal-dow', d)));
    const lead = new Date(Date.UTC(calMonth.y, calMonth.m, 1)).getUTCDay(), days = new Date(Date.UTC(calMonth.y, calMonth.m + 1, 0)).getUTCDate();
    for (let i = 0; i < lead; i++) grid.appendChild(el('div', 'mcal-cell empty'));
    let n = 0;
    for (let d = 1; d <= days; d++) {
      const ds = calMonth.y + '-' + String(calMonth.m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const on = set.has(ds); if (on) n++;
      const c = el('div', 'mcal-cell' + (on ? ' on' : '') + (ds === todayStr ? ' today' : ''), String(d));
      if (on) c.title = 'You studied on ' + nice(ds);
      grid.appendChild(c);
    }
    $('calNote').textContent = n ? 'You studied ' + plural(n, 'day', 'days') + ' in ' + MONTHS[calMonth.m] + '.' : 'No study days in ' + MONTHS[calMonth.m] + '.';
  }

  function badges(set, best, totals, sums) {
    const all = sums.some((s) => s.finished >= s.total && s.total > 0);
    const list = [
      ['First study day', set.size >= 1], ['3 days in a row', best >= 3], ['7 days in a row', best >= 7], ['14 days in a row', best >= 14],
      ['First unit finished', totals.finished >= 1], ['5 units finished', totals.finished >= 5], ['10 units finished', totals.finished >= 10],
      ['A whole course finished', all], ['Extra lesson finished', totals.extrasDone >= 1]
    ];
    const box = $('badges'); box.textContent = '';
    list.forEach(([t, ok]) => {
      const b = el('div', 'acct-badge' + (ok ? ' on' : ''));
      b.appendChild(el('span', 'acct-badge-ico', ok ? '\u2713' : '\u2022')); b.appendChild(el('span', null, t));
      b.setAttribute('aria-label', t + (ok ? ': earned' : ': not yet'));
      box.appendChild(b);
    });
  }

  /* Attendance and points published by the teacher (js dashboard "Gradebook Import"). Shown only if she published them. */
  function drawResults(p) {
    const att = Array.isArray(p.attendance) ? p.attendance : [], res = Array.isArray(p.results) ? p.results : [];
    const when = p.gradebookAt ? 'Updated ' + nice(msDay(Number(p.gradebookAt))) + '. ' : '';
    $('attCard').hidden = !att.length; $('ptsCard').hidden = !res.length;
    const ab = $('attBody'); ab.textContent = '';
    att.forEach((r) => {
      const box = el('div', 'acct-att');
      if (att.length > 1) box.appendChild(el('h3', 'acct-h3', r.c || 'Class'));
      const st = el('div', 'acct-stats');
      [['Classes held', r.held], ['Present', r.present], ['Absent', r.absent], ['Excused', r.excused]].forEach(([l, v]) => {
        const c = el('div', 'acct-stat'); c.appendChild(el('div', 'acct-stat-n', String(v == null ? 0 : v))); c.appendChild(el('div', 'acct-stat-l', l)); st.appendChild(c);
      });
      box.appendChild(st);
      const dates = (l, a) => (a && a.length ? box.appendChild(el('p', 'acct-att-line', l + ': ' + a.join(', '))) : null);
      dates('Absent on', r.absentDates); dates('Excused on', r.excusedDates);
      if (r.status) box.appendChild(el('p', 'acct-att-line', r.status));
      ab.appendChild(box);
    });
    $('attNote').textContent = att.length ? when + 'Something wrong? Tell your teacher.' : '';
    const pb = $('ptsBody'); pb.textContent = '';
    const byClass = {}; res.forEach((x) => { (byClass[x.c || ''] = byClass[x.c || ''] || []).push(x); });
    Object.keys(byClass).forEach((c) => {
      const box = el('div', 'acct-pts');
      if (Object.keys(byClass).length > 1 || c) box.appendChild(el('h3', 'acct-h3', c || 'Points'));
      const gs = {}; byClass[c].forEach((x) => { (gs[x.g || ''] = gs[x.g || ''] || []).push(x); });
      Object.keys(gs).forEach((g) => {
        if (g) box.appendChild(el('div', 'acct-pts-g', g));
        const ul = el('ul', 'acct-pts-list');
        gs[g].forEach((x) => {
          const li = el('li'); li.appendChild(el('span', null, x.l || ''));
          li.appendChild(el('b', null, String(x.v) + (x.o != null ? ' / ' + x.o : '')));
          ul.appendChild(li);
        });
        box.appendChild(ul);
      });
      pb.appendChild(box);
    });
    $('ptsNote').textContent = res.length ? when + 'Something wrong? Tell your teacher.' : '';
  }

  let calBound = false;
  function showProgress(p) {
    const todayStr = A.today();
    const set = new Set(p.studyDays || []);
    const units = p.units || {};
    const keys = Object.keys(units).map((k) => { const i = k.indexOf('__'), v = units[k] || {}; return { course: k.slice(0, i), unit: k.slice(i + 2), last: Number(v.last) || 0 }; }).filter((u) => u.course && u.unit);
    const totals = CoursePlan.totals(units);

    const bad = A.lastError();
    say($('saveWarn'), bad ? 'We could not save your last unit (error ' + (bad.status || 'offline') + '). Your days and units may be missing here. Please tell your teacher.' : '');
    $('progHi').textContent = 'Hi, ' + (p.nickname || p.firstName) + '!';
    $('progWho').textContent = p.firstName + ' ' + p.lastName + ' \u00B7 ID ' + p.studentId;

    const tiles = $('tiles'); tiles.textContent = '';
    const streak = streakOf(set, todayStr), best = bestStreak(p.studyDays || []);
    tiles.appendChild(tile(set.size, set.size === 1 ? 'Day studied' : 'Days studied'));
    tiles.appendChild(tile(streak, streak === 1 ? 'Day in a row' : 'Days in a row'));
    tiles.appendChild(tile(totals.opened, totals.opened === 1 ? 'Unit opened' : 'Units opened'));
    tiles.appendChild(tile(totals.finished, totals.finished === 1 ? 'Unit finished' : 'Units finished'));

    const month = todayStr.slice(0, 7), thisMonth = Array.from(set).filter((d) => d.startsWith(month)).length;
    const first = Array.from(set).sort()[0];
    $('facts').textContent = set.size ? 'Best streak: ' + plural(best, 'day', 'days') + ' \u00B7 This month: ' + plural(thisMonth, 'day', 'days') + ' \u00B7 You started on ' + nice(first) : '';

    const strip = $('dayStrip'); strip.textContent = '';
    for (let i = 13; i >= 0; i--) {
      const d = addDays(todayStr, -i), dt = new Date(d + 'T00:00:00Z');
      const c = el('div', 'acct-day' + (set.has(d) ? ' on' : '') + (i === 0 ? ' today' : ''));
      c.appendChild(el('span', 'acct-day-w', 'SMTWTFS'[dt.getUTCDay()]));
      c.appendChild(el('span', 'acct-day-n', String(dt.getUTCDate())));
      c.setAttribute('title', d + (set.has(d) ? ': studied' : ''));
      strip.appendChild(c);
    }
    if (window.StudyCoach) StudyCoach.mount(strip.closest('.acct-card'), p.studyDays || []);

    const latest = keys.slice().sort((a, b) => b.last - a.last)[0];
    $('continueCard').hidden = !latest;
    if (latest) {
      const cn = CoursePlan.ORDER.includes(latest.course) ? COURSE_PLAN[latest.course].name : latest.course;
      $('contTitle').textContent = CoursePlan.titleOf(latest.course, latest.unit);
      $('contCourse').textContent = cn;
      $('contLink').href = unitHref(latest.course, latest.unit);
      $('contLink').textContent = units[latest.course + '__' + latest.unit].done ? 'Open again' : 'Continue';
    }

    /* the student's classes first, then any other course they have opened a unit in */
    const enroll = A.enrollOf(p.courses || []);
    const shown = CoursePlan.ORDER.filter((c) => c in enroll || keys.some((k) => k.course === c));
    const list = $('courseList'); list.textContent = '';
    const sums = [];
    shown.forEach((cid, i) => { const sum = CoursePlan.summary(cid, units); sums.push(sum); list.appendChild(courseCard(sum, enroll[cid] || '', i === 0)); });
    $('emptyCard').hidden = shown.length > 0;

    drawResults(p);
    badges(set, best, totals, sums);
    calMonth = null; drawCalendar(set, todayStr);
    if (!calBound) {
      calBound = true;
      $('calPrev').addEventListener('click', () => { calMonth.m--; if (calMonth.m < 0) { calMonth.m = 11; calMonth.y--; } drawCalendar(window.__acctSet, A.today()); });
      $('calNext').addEventListener('click', () => { calMonth.m++; if (calMonth.m > 11) { calMonth.m = 0; calMonth.y++; } drawCalendar(window.__acctSet, A.today()); });
    }
    window.__acctSet = set;

    buildChecks($('mCourses'), p.courses || []);
    say($('eCourses2'), !(p.courses && p.courses.length) ? 'Add your class code to see your assignments on the home page.' : ''); $('okCourses').hidden = true;
    $('accName').textContent = p.firstName + ' ' + p.lastName + ' (' + p.nickname + ')';
    $('accId').textContent = p.studentId;
    $('accEmail').textContent = p.email || '';
    $('nNick').value = p.nickname || '';
    show('vProg');
  }

  $('btnCourses').addEventListener('click', async () => {
    const pk = await picked($('mCourses')), list = pk.list; $('okCourses').hidden = true;
    if (pk.problem) { say($('eCourses2'), pk.problem); return; }
    if (!list.length) { say($('eCourses2'), 'Please type your class code, or choose a course.'); return; }
    say($('eCourses2'), '');
    try { if (!demo) await A.setCourses(list); $('okCourses').hidden = false; }
    catch (e) { say($('eCourses2'), 'We could not save. Check your internet and try again.'); }
  });

  $('nickForm').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const nick = A.cleanName($('nNick').value), err = A.checkName(nick, 'nickname');
    say($('eNick2'), err); if (err) return;
    try {
      if (!demo) await A.setNickname(nick);
      $('progHi').textContent = 'Hi, ' + nick + '!';
      $('accName').textContent = $('accName').textContent.replace(/\(.*\)$/, '(' + nick + ')');
      $('nickForm').closest('details').open = false;
    } catch (e) { say($('eNick2'), 'We could not save. Check your internet and try again.'); }
  });

  /* ---------- Demo (localhost only) ---------- */
  function sample(over) {
    const t = A.today(), dd = (n) => { const d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
    return Object.assign({
      uid: 'demo', courses: ['mice:TBM', 'communication'], firstName: 'Nattaya', lastName: 'Srisuk', nickname: 'Nok', studentId: '6612345678', email: '6612345678@pkru.ac.th',
      studyDays: [dd(0), dd(1), dd(2), dd(4), dd(5), dd(9), dd(12), dd(20)],
      attendance: [{ c: 'English for MICE (TBM)', held: 13, present: 10, absent: 2, excused: 1, absentDates: ['11 Aug', '08 Sep'], excusedDates: ['25 Aug'] }],
      results: [{ c: 'English for MICE (TBM)', g: 'Midterm Examination', l: 'Score', v: 38, o: 50 }, { c: 'English for MICE (TBM)', g: 'Professional Writing Tasks', l: 'Task 1 (U1CS)', v: 85, o: 100 }],
      gradebookAt: Date.now() - 86400e3,
      units: {
        'mice__unit-9': { last: Date.now() - 3600e3, done: '' },
        'mice__unit-6': { last: Date.now() - 5 * 86400e3, done: dd(5) },
        'mice__unit-4': { last: Date.now() - 9 * 86400e3, done: dd(9) },
        'wellness__unit-3': { last: Date.now() - 12 * 86400e3, done: dd(12) },
        'writing__unit-2': { last: Date.now() - 2 * 86400e3, done: '' }
      }
    }, over || {});
  }
  function startDemo() {
    if (demo === 'form') return showForm({ email: '6612345678@pkru.ac.th' });
    if (demo === 'in') return showProgress(sample());
    if (demo === 'empty') return showProgress(sample({ studyDays: [], units: {} }));
    showOut();
  }

  start();
})();
