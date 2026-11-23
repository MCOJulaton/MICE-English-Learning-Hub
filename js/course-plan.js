/* ===================== COURSE PLAN: the 15 slots of each course =====================
   Every course has 15 units. A "slot" is one numbered unit. Most slots are one regular unit, but a slot can also be:
     - not built yet (unit: null): it still counts in the 15 and shows as "Not open yet",
     - one integrated unit that covers two slots (from 7 to 8): finishing it finishes both slots.
   "Extras" are integrated or special lessons that do NOT take a slot (for example a Listening Challenge). They are listed
   on their own and are not counted in the 15. The midterm and final exams are outside the 15 and are not listed here.
   My Progress and the home page use this file for "Finished 4 of 15 units".

   TO CHANGE A COURSE: edit the list below.
     U(5)                  slot 5 is page unit-5 of that course
     S(2)                  slot 2 exists but is not built yet
     I(7, 8, 'folder', 'Title')   one integrated lesson (a page folder) that covers slots 7 to 8
   When a "not built yet" unit is built, replace S(n) with U(n). Page folders are courses/<course>/<folder>/. */
const COURSE_PLAN = (function () {
  const U = (n) => ({ from: n, to: n, unit: 'unit-' + n });
  const S = (n) => ({ from: n, to: n, unit: null });
  const I = (from, to, unit, title) => ({ from, to, unit, title });
  const range = (a, b, f) => { const out = []; for (let i = a; i <= b; i++) out.push(f(i)); return out; };
  return {
    mice: {
      name: 'English for MICE',
      slots: [].concat(range(1, 3, S), range(4, 6, U), [I(7, 8, 'integrated-email-lesson', 'Integrated Email Lesson')], range(9, 15, U)),
      extras: [['listening-challenge', 'Listening Challenge']]
    },
    /* ASSUMED: Wellness mirrors MICE (the Guest Journey fills slots 7 and 8; Unit 16 and the Listening Challenge are extras). */
    wellness: {
      name: 'English for Wellness Tourism',
      slots: [].concat(range(1, 2, S), range(3, 6, U), [I(7, 8, 'guest-journey', 'Guest Journey')], range(9, 15, U)),
      extras: [['unit-16', 'Unit 16: Final Project'], ['listening-challenge', 'Listening Challenge']]
    },
    /* ASSUMED: Communication has units 1 to 11 built and 12 to 15 still to come. */
    communication: {
      name: 'English for Communication',
      slots: [].concat(range(1, 11, U), range(12, 15, S)),
      extras: []
    },
    writing: { name: 'Principles of English Writing', slots: range(1, 7, U), extras: [['unit-0', 'Start here: Course Walk-Through']] },
    'business-communication': { name: 'Business Communication', slots: range(1, 15, U), extras: [] }
  };
})();

const CoursePlan = (function () {
  const ORDER = ['mice', 'communication', 'wellness', 'writing', 'business-communication'];
  const decode = (s) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };

  function catalogUnit(course, unit) {
    try { return typeof findCatalogUnit === 'function' ? findCatalogUnit(course, unit) : null; } catch (e) { return null; }
  }
  function isLocked(course, unit) {
    const hit = catalogUnit(course, unit);
    try { return !!(hit && typeof isUnitLocked === 'function' && isUnitLocked(hit.unit)); } catch (e) { return false; }
  }
  function titleOf(course, unit, n) {
    const hit = catalogUnit(course, unit);
    if (hit && hit.unit.unit) return decode(hit.unit.unit);
    if (n) return 'Unit ' + n;
    const m = String(unit).match(/^unit-(\d+)$/);
    return m ? 'Unit ' + m[1] : String(unit).replace(/-/g, ' ').replace(/\b[a-z]/g, (x) => x.toUpperCase());
  }
  const span = (s) => s.to - s.from + 1;

  /* units = students/{uid}.units, for example { 'mice__unit-4': { last: <ms>, done: '2026-11-03' } } */
  function state(course, unitId, units, soonIfLocked) {
    if (!unitId) return { state: 'soon', last: 0, done: '' };
    const v = units && units[course + '__' + unitId];
    if (v && v.done) return { state: 'done', last: Number(v.last) || 0, done: v.done };
    if (v) return { state: 'open', last: Number(v.last) || 0, done: '' };
    return { state: soonIfLocked && isLocked(course, unitId) ? 'soon' : 'todo', last: 0, done: '' };
  }

  function summary(course, units) {
    const plan = COURSE_PLAN[course]; if (!plan) return null;
    const slots = plan.slots.map((s) => {
      const st = state(course, s.unit, units, true);
      const label = s.unit ? (s.title || titleOf(course, s.unit, s.from)) : 'Unit ' + s.from;
      const range = s.from === s.to ? 'Unit ' + s.from : 'Units ' + s.from + ' and ' + s.to;
      return Object.assign({ from: s.from, to: s.to, span: span(s), unit: s.unit, label: s.title ? range + ': ' + s.title : label, planned: !s.unit }, st);
    });
    const known = new Set(plan.slots.map((s) => s.unit).filter(Boolean).concat(plan.extras.map((e) => e[0])));
    const extras = plan.extras.map(([unit, title]) => Object.assign({ unit, label: title }, state(course, unit, units, true)));
    /* anything else the student opened in this course (a page that is not in the plan) is listed as an extra too */
    Object.keys(units || {}).forEach((k) => {
      const i = k.indexOf('__'); if (k.slice(0, i) !== course) return;
      const unit = k.slice(i + 2); if (known.has(unit)) return;
      extras.push(Object.assign({ unit, label: titleOf(course, unit) }, state(course, unit, units, false)));
    });
    const total = slots.reduce((n, s) => n + s.span, 0);
    const finished = slots.filter((s) => s.state === 'done').reduce((n, s) => n + s.span, 0);
    const opened = slots.filter((s) => s.state === 'done' || s.state === 'open').reduce((n, s) => n + s.span, 0);
    return { course, name: plan.name, total, finished, opened, slots, extras, extrasDone: extras.filter((e) => e.state === 'done').length };
  }

  /* Totals across every course, for the stat tiles. */
  function totals(units) {
    let finished = 0, opened = 0, extrasDone = 0;
    ORDER.forEach((c) => { const s = summary(c, units); if (s) { finished += s.finished; opened += s.opened; extrasDone += s.extrasDone; } });
    return { finished, opened, extrasDone };
  }
  return { ORDER, summary, totals, titleOf };
})();
