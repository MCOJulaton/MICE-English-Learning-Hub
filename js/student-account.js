/* ===================== STUDENT ACCOUNT (Google sign-in) =====================
   A student signs in once with their university Google account on the Account page. This file does the rest:
   - keeps a small copy of who is signed in (localStorage 'hub_acct_v1') so a page knows who is signed in without loading anything,
   - on a unit page (only when signed in) records "today is a study day" and "this unit was opened",
   - records "this unit is finished" when the unit calls HubAccount.finished(),
   - gives the Account page what it needs: sign in, sign out, profile, nickname.
   Everything is saved in ONE Firestore document per student: students/{uid}
     { uid, studentId, firstName, lastName, nickname, email, createdAt, lastSeen,
       studyDays: ['2026-11-02', ...], units: { 'mice__unit-9': { last: <ms>, done: '2026-11-03' } } }
   plus studentIds/{studentId in lower case} = { uid } so one Student ID belongs to one account.
   The Firebase sign-in code (about 60 KB) is loaded only when it is needed: after the student presses Sign in, or on a
   page where the student is already signed in. Signed-out visitors download nothing extra.
   Nothing here ever blocks a unit page: every call is wrapped, and a failed save is retried on the next visit.
   A student's study days and units are saved to that student's own document only, also when the page runs on localhost,
   so you can test the whole flow with your own test account (Reset it on the dashboard Student Accounts screen).
   The Account page has ?demo=in|form|out|empty (localhost only) for looking at each screen with made-up data. */
(function () {
  'use strict';
  const PROJECT = 'mice-teacher-dashboard-5f9da';
  const FB = { apiKey: 'AIzaSyDpmwdnYvY9JguBE-Bi97l2J6DlEfo_lpU', authDomain: PROJECT + '.firebaseapp.com', projectId: PROJECT };
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const DOCS = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents';
  const CACHE = 'hub_acct_v1', QUEUE = 'hub_acct_q', IDENTITY = 'hub_student_identity', ERR = 'hub_acct_err';
  const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

  /* Bangkok calendar day, whatever the phone's clock zone is. */
  const today = () => new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } };
  const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } };

  const cached = () => { const c = lsGet(CACHE); return c && c.uid ? c : null; };
  /* The courses a student can choose (ids match js/course-catalog.js where a course has assignments there). */
  const COURSE_LIST = [['mice', 'English for MICE'], ['communication', 'English for Communication'], ['wellness', 'English for Wellness Tourism'], ['writing', 'Principles of English Writing'], ['business-communication', 'Business Communication']];
  const COURSE_IDS = COURSE_LIST.map((c) => c[0]);
  /* A student's courses are saved as 'mice:TBM' (course and group) or just 'wellness' (course only). The groups and
     their class codes are made by the teacher on the dashboard Classes screen and live in Firestore:
       siteSettings/classes  (public)  { classes: [{ course, group, label, hash }] }   hash = SHA-256('mice-class|' + CODE)
     so the codes themselves are not on the site. */
  const GROUP_RE = /^[A-Za-z0-9-]{1,20}$/;
  /* One entry per course; an entry with a group wins over a course-only entry. */
  function cleanCourses(l) {
    const by = {}, order = [];
    (Array.isArray(l) ? l : []).forEach((x) => {
      const [id, g] = String(x).split(':');
      if (!COURSE_IDS.includes(id)) return;
      const entry = g && GROUP_RE.test(g) ? id + ':' + g : id;
      if (!(id in by)) order.push(id);
      if (!(id in by) || (entry.includes(':') && !by[id].includes(':'))) by[id] = entry;
    });
    return order.map((id) => by[id]);
  }
  /* ['mice:TBM', 'wellness'] -> { mice: 'TBM', wellness: '' } */
  function enrollOf(l) { const m = {}; cleanCourses(l).forEach((x) => { const [id, g] = x.split(':'); m[id] = g || ''; }); return m; }

  /* ---------- the teacher's classes and codes ---------- */
  const CLASSES_KEY = 'hub_classes_v1';
  let classList = (() => { const c = lsGet(CLASSES_KEY); return c && Array.isArray(c.list) ? c.list : []; })();
  let classesP = null;
  function loadClasses(force) {
    const c = lsGet(CLASSES_KEY);
    if (!force && c && Date.now() - (c.at || 0) < 10 * 60 * 1000) { classList = c.list || []; return Promise.resolve(classList); }
    if (!classesP) {
      classesP = fetch(DOCS + '/siteSettings/classes?key=' + FB.apiKey, { cache: 'no-store' }).then((r) => {
        if (r.status === 404) return [];
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json().then((d) => {
          const arr = (fromDoc(d).classes || []).filter((x) => x && x.course && x.hash);
          return arr;
        });
      }).then((list) => {
        classList = list; lsSet(CLASSES_KEY, { at: Date.now(), list });
        try { window.dispatchEvent(new CustomEvent('hub-classes')); } catch (e) { /* ignore */ }
        return list;
      }).catch((e) => { classesP = null; throw e; });
      classesP.then(() => { classesP = null; }, () => { classesP = null; });
    }
    return classesP;
  }
  /* Group names of a course, from the classes already loaded (for the filters). */
  const groupsOf = (id) => Array.from(new Set(classList.filter((x) => x.course === id && x.group).map((x) => x.group)));
  async function sha(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  /* Turns a class code into { course, group, label }. Resolves null if the code is unknown; rejects if the list cannot be loaded. */
  async function resolveClass(code) {
    const c = String(code || '').trim().toUpperCase();
    if (!c) return null;
    const list = await loadClasses(false);
    const h = await sha('mice-class|' + c);
    let hit = list.find((x) => x.hash === h);
    if (!hit) { const fresh = await loadClasses(true); hit = fresh.find((x) => x.hash === h); } /* a code made a minute ago */
    return hit ? { course: hit.course, group: hit.group || '', label: hit.label || '' } : null;
  }
  function setCache(p) {
    lsSet(CACHE, { uid: p.uid, nickname: p.nickname, studentId: p.studentId, firstName: p.firstName, lastName: p.lastName, courses: cleanCourses(p.courses) });
    /* The unit check-in forms already know how to prefill from this key. */
    lsSet(IDENTITY, { studentId: p.studentId, firstName: p.firstName, lastName: p.lastName });
  }
  const clearCache = () => lsDel(CACHE);

  /* ---------- Firestore value helpers ---------- */
  function toV(v) {
    if (typeof v === 'string') return { stringValue: v };
    if (typeof v === 'number') return { integerValue: String(Math.round(v)) };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (Array.isArray(v)) return { arrayValue: v.length ? { values: v.map(toV) } : {} };
    const f = {}; Object.keys(v || {}).forEach((k) => { f[k] = toV(v[k]); });
    return { mapValue: Object.keys(f).length ? { fields: f } : {} };
  }
  function fromV(v) {
    if (!v) return null;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return Number(v.doubleValue);
    if ('booleanValue' in v) return v.booleanValue;
    if ('timestampValue' in v) return v.timestampValue;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromV);
    if ('mapValue' in v) { const o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach((k) => { o[k] = fromV(f[k]); }); return o; }
    return null;
  }
  const fromDoc = (d) => fromV({ mapValue: { fields: d.fields || {} } });

  /* ---------- Firebase sign-in (loaded only when needed) ---------- */
  let authP = null;
  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src));
      document.head.appendChild(s);
    });
  }
  function getAuth() {
    if (authP) return authP;
    authP = (async () => {
      await loadScript(SDK + 'firebase-app-compat.js');
      await loadScript(SDK + 'firebase-auth-compat.js');
      if (!firebase.apps.length) firebase.initializeApp(FB);
      return firebase.auth();
    })();
    authP.catch(() => { authP = null; });
    return authP;
  }
  /* Resolves with the signed-in user (or null) once Firebase has read the saved session. */
  function currentUser() {
    return getAuth().then((a) => new Promise((res) => { const off = a.onAuthStateChanged((u) => { off(); res(u); }); }));
  }
  async function signIn() {
    const a = await getAuth();
    const p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    return (await a.signInWithPopup(p)).user;
  }
  async function signOut() { const a = await getAuth(); await a.signOut(); clearCache(); }

  async function call(method, path, body, query) {
    const u = await currentUser();
    if (!u) { const e = new Error('signed-out'); e.status = 401; throw e; }
    const t = await u.getIdToken();
    const r = await fetch(DOCS + path + (query || ''), {
      method, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: body ? JSON.stringify(body) : undefined
    });
    if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; }
    return r.json();
  }

  /* ---------- Profile ---------- */
  async function getProfile() {
    try { return fromDoc(await call('GET', '/students/' + (await currentUser()).uid)); }
    catch (e) { if (e.status === 404) return null; throw e; }
  }
  /* Claims the Student ID first (one ID, one account), then saves the profile. Throws code 'taken' if another account has the ID. */
  async function createProfile(p) {
    const u = await currentUser(); if (!u) throw new Error('signed-out');
    const key = encodeURIComponent(p.studentId.toLowerCase());
    const nowIso = new Date().toISOString();
    try {
      await call('POST', '/studentIds', { fields: { uid: toV(u.uid), studentId: toV(p.studentId), at: { timestampValue: nowIso } } }, '?documentId=' + key);
    } catch (e) {
      if (e.status !== 409) throw e;
      let mine = false;
      try { mine = fromDoc(await call('GET', '/studentIds/' + key)).uid === u.uid; } catch (e2) { /* someone else's claim: not readable */ }
      if (!mine) { const err = new Error('taken'); err.code = 'taken'; throw err; }
    }
    const fields = {
      uid: toV(u.uid), studentId: toV(p.studentId), firstName: toV(p.firstName), lastName: toV(p.lastName), nickname: toV(p.nickname),
      courses: toV(cleanCourses(p.courses)),
      email: toV(u.email || ''), createdAt: { timestampValue: nowIso }, lastSeen: { timestampValue: nowIso }, studyDays: toV([]), units: toV({})
    };
    await call('POST', '/students', { fields }, '?documentId=' + encodeURIComponent(u.uid));
    const profile = fromDoc({ fields });
    setCache(profile);
    return profile;
  }
  async function setCourses(list) {
    const courses = cleanCourses(list);
    const u = await currentUser();
    await call('PATCH', '/students/' + u.uid, { fields: { courses: toV(courses) } }, '?updateMask.fieldPaths=courses');
    const c = cached(); if (c) { c.courses = courses; lsSet(CACHE, c); }
    return courses;
  }
  async function setNickname(nickname) {
    const u = await currentUser();
    await call('PATCH', '/students/' + u.uid, { fields: { nickname: toV(nickname) } }, '?updateMask.fieldPaths=nickname');
    const c = cached(); if (c) { c.nickname = nickname; lsSet(CACHE, c); }
  }

  /* ---------- Study days and units ---------- */
  function unitKey() {
    const m = location.pathname.match(/\/courses\/([^/]+)\/([^/]+)\//);
    return m ? m[1] + '__' + m[2] : '';
  }
  /* One commit: lastSeen, the unit's "last opened" time (and "done" date), and today added to studyDays once. */
  async function send(item) {
    const u = await currentUser();
    if (!u) { clearCache(); return true; }
    const name = 'projects/' + PROJECT + '/databases/(default)/documents/students/' + u.uid;
    const unit = { last: { integerValue: String(item.ts) } };
    const field = 'units.`' + item.key + '`.';
    const mask = ['lastSeen', field + 'last'];
    if (item.kind === 'done') { unit.done = { stringValue: item.day }; mask.push(field + 'done'); }
    const write = {
      update: { name, fields: { lastSeen: { timestampValue: new Date(item.ts).toISOString() }, units: { mapValue: { fields: { [item.key]: { mapValue: { fields: unit } } } } } } },
      updateMask: { fieldPaths: mask },
      updateTransforms: [{ fieldPath: 'studyDays', appendMissingElements: { values: [{ stringValue: item.day }] } }],
      currentDocument: { exists: true }
    };
    try { await call('POST', ':commit', { writes: [write] }); lsDel(ERR); return true; }
    catch (e) {
      /* Remember the failure so My Progress can say so (a save that fails must never be silent). */
      lsSet(ERR, { status: e.status || 0, at: Date.now() });
      try { console.warn('[HubAccount] could not save progress', e.status || e.message); } catch (x) { /* ignore */ }
      if (e.status === 404 || e.status === 400) { if (e.status === 404) clearCache(); return true; } /* no profile (any more) or a bad request: nothing to retry */
      return false;
    }
  }
  async function flushQueue() {
    const list = lsGet(QUEUE) || []; if (!list.length) return;
    lsDel(QUEUE);
    const rest = [];
    for (const it of list) { if (!(await send(it))) rest.push(it); }
    if (rest.length) lsSet(QUEUE, rest.slice(-50));
  }
  const sent = {};
  async function track(kind) {
    const key = unitKey();
    if (!key || !cached() || sent[kind]) return;
    sent[kind] = true;
    const item = { kind, key, ts: Date.now(), day: today() };
    try {
      if (!(await send(item))) lsSet(QUEUE, ((lsGet(QUEUE) || []).concat([item])).slice(-50));
      else flushQueue();
    } catch (e) { lsSet(QUEUE, ((lsGet(QUEUE) || []).concat([item])).slice(-50)); }
  }

  /* ---------- Helpers for the Account page ---------- */
  const THAI = /[\u0E00-\u0E7F]/;
  /* Returns '' if the name is fine, otherwise a short A1 message. */
  function checkName(v, what) {
    if (!v) return 'Please write your ' + what + '.';
    if (THAI.test(v)) return 'Please use English letters, not Thai letters.';
    if (!/^[A-Za-z][A-Za-z .'-]{0,39}$/.test(v)) return 'Use English letters only. No numbers.';
    return '';
  }
  const cleanName = (v) => {
    v = String(v || '').replace(/\s+/g, ' ').trim();
    return (v === v.toLowerCase() || v === v.toUpperCase()) ? v.toLowerCase().replace(/(^|[ '-])([a-z])/g, (m, a, b) => a + b.toUpperCase()) : v;
  };
  const checkStudentId = (v) => (/^[A-Za-z0-9-]{5,20}$/.test(v) ? '' : 'Use 5 to 20 letters or numbers. No spaces.');
  /* Google refuses to sign in inside the LINE, Facebook and Instagram apps. */
  const inAppBrowser = () => /Line\/|FBAN|FBAV|Instagram|MicroMessenger|; wv\)/i.test(navigator.userAgent);

  window.HubAccount = {
    today, cached, setCache, clearCache, getAuth, currentUser, signIn, signOut, getProfile, createProfile, setNickname, setCourses, COURSE_LIST, groupsOf, loadClasses, resolveClass, cleanCourses, enrollOf,
    finished: () => { track('done'); }, lastError: () => lsGet(ERR), clearError: () => lsDel(ERR), checkName, cleanName, checkStudentId, inAppBrowser, isLocal
  };

  /* A signed-in student does not fill in the unit's check-in form any more: the account already knows the Student ID and the
     name. We fill the form and press its own submit, so everything after it (the Check-In record, the saved progress,
     the name badge) works exactly as before. A student who is not signed in still sees the form. */
  function autoCheckin() {
    const c = cached(), form = document.getElementById('checkinForm'), gate = document.getElementById('checkinGate');
    if (!c || !form || !gate) return;
    document.documentElement.classList.add('hub-signed-in');
    const st = document.createElement('style');
    st.textContent = '.hub-signed-in .student-switch-btn{display:none !important}'; /* no "Switch" to another student */
    document.head.appendChild(st);
    if (gate.style.display === 'none') return; /* already checked in earlier today */
    const put = (id, v) => { const e = document.getElementById(id); if (e) e.value = v; };
    put('ciId', c.studentId); put('ciFirst', c.firstName); put('ciLast', c.lastName);
    gate.style.display = 'none';
    try { if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
    catch (e) { gate.style.display = ''; }
  }
  if (cached()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoCheckin); else autoCheckin();
  }

  /* A unit page opened by a signed-in student counts as a study day and an opened unit. */
  if (unitKey() && cached()) {
    const go = () => { track('open'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})();
