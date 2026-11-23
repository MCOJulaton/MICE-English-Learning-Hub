/* ===================== GRADEBOOK IMPORT: reading the teacher's Excel gradebook =====================
   Reads the semester gradebook (one sheet per class, for example "MICE TBM", "MICE WTM", "EWT", "EFC") in the teacher's
   own browser. Nothing from the file is uploaded; only the numbers the teacher chooses are copied to each student's own
   private record (see renderGradebookImport in teacher-app.js).

   The layout it understands (found by looking for the heading "Student ID", so extra rows above and extra columns are fine):
     heading row      : section titles (ATTENDANCE, MIDTERM EXAMINATION, ..., FINAL GRADE), written once over merged cells
     second row       : short labels (for example U1, U3-VOC)
     third row        : column labels (dates such as "07 Jul", "Quiz 1 /100", "Score /50", "Present", "Total Absences" ...)
     student rows     : No., Student ID, name, nickname, then the columns
   Attendance codes: P present, A absent, E excused, NC no class.
   Columns called Average, Weighted, Final Grade, Letter Grade and Status are not offered as normal scores. Final Grade,
   Letter Grade and Status are offered separately, unticked, as "final grade".

   Needs the SheetJS library (global XLSX); loadLibrary() loads it from cdnjs with an integrity hash. */
const GradebookImport = (function () {
  const XLSX_URL = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
  const XLSX_SRI = 'sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw';
  let libP = null;
  function loadLibrary() {
    if (typeof XLSX !== 'undefined') return Promise.resolve();
    if (!libP) libP = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = XLSX_URL; s.integrity = XLSX_SRI; s.crossOrigin = 'anonymous';
      s.onload = res; s.onerror = () => { libP = null; rej(new Error('Could not load the Excel reader. Check your internet and try again.')); };
      document.head.appendChild(s);
    });
    return libP;
  }

  const clean = (v) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  const num = (v) => { if (typeof v === 'number' && isFinite(v)) return v; const n = parseFloat(String(v).replace(/,/g, '')); return String(v).trim() !== '' && isFinite(n) && /^[-+]?[\d.,]+$/.test(String(v).trim()) ? n : null; };
  /* "VOCABULARY & LISTENING QUIZZES (15%)" -> "Vocabulary & Listening Quizzes" */
  function titleCase(s) {
    s = clean(s).replace(/\s*\(.*$/, '').replace(/\s*\d+\s*%.*$/, '');
    return s.toLowerCase().replace(/(^|[\s&/-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  }
  const isDateLabel = (v) => v instanceof Date || /^\d{1,2}\s*[A-Za-z]{3,9}$/.test(clean(v));
  function dateText(v) {
    if (v instanceof Date) return String(v.getDate()).padStart(2, '0') + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][v.getMonth()];
    return clean(v);
  }

  /* -> { sheets: [ { name, items: [...], attendanceCols, rows: [...] } ] }  (sheets without a "Student ID" heading are skipped) */
  async function parse(arrayBuffer) {
    await loadLibrary();
    const wb = XLSX.read(arrayBuffer, { type: 'array', cellDates: true });
    const sheets = [];
    wb.SheetNames.forEach((name) => {
      const grid = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: true, defval: null });
      let h = -1;
      for (let i = 0; i < Math.min(grid.length, 60); i++) if (clean(grid[i] && grid[i][1]).toLowerCase() === 'student id') { h = i; break; }
      if (h < 0 || grid.length < h + 4) return;
      const top = grid[h] || [], sub = grid[h + 1] || [], lab = grid[h + 2] || [];
      const width = Math.max(top.length, sub.length, lab.length);

      const cols = []; let group = '';
      for (let c = 4; c < width; c++) {
        if (clean(top[c])) group = clean(top[c]);
        const label = clean(lab[c]), subL = clean(sub[c]);
        if (!label && !subL) continue;
        cols.push({ c, group, label, sub: subL, raw: lab[c] });
      }

      const items = [], dateCols = [], summary = {};
      cols.forEach((k) => {
        const g = k.group.toUpperCase();
        if (/ATTENDANCE/.test(g) && /SUMMARY/.test(g)) {
          const l = k.label.toLowerCase();
          if (l.startsWith('present')) summary.present = k.c;
          else if (l.startsWith('total absences') || l.startsWith('absences')) summary.absent = k.c;
          else if (l.startsWith('excused')) summary.excused = k.c;
          else if (l.startsWith('no class')) summary.noClass = k.c;
          else if (l.startsWith('actual classes')) summary.held = k.c;
          else if (l.startsWith('absence status')) summary.status = k.c;
          return;
        }
        if (/ATTENDANCE/.test(g) && isDateLabel(k.raw)) { dateCols.push({ c: k.c, date: dateText(k.raw) }); return; }
        if (/^(average|weighted)/i.test(k.label)) return;
        const m = k.label.match(/\/\s*(\d+(?:\.\d+)?)\s*$/);
        const kind = /final grade|^letter|^status/i.test(k.label) ? 'grade' : 'score';
        if (!m && kind !== 'grade') return; /* text columns such as GROUP */
        const name = clean(k.label.replace(/\/\s*\d+(?:\.\d+)?\s*$/, '')) || k.label;
        items.push({
          key: titleCase(k.group) + '|' + name + '|' + k.sub, c: k.c, group: titleCase(k.group) || 'Other', name: name + (k.sub && kind === 'score' && !/^score$/i.test(name) ? ' (' + k.sub + ')' : ''),
          max: m ? Number(m[1]) : null, kind, defaultOn: kind === 'score' && /MIDTERM|FINAL (EXAMINATION|EXAM|QUIZ)/.test(g) && !/GRADE/.test(g) && /^score$/i.test(name)
        });
      });

      const rows = [];
      for (let r = h + 3; r < grid.length; r++) {
        const row = grid[r] || [], id = clean(row[1]);
        if (!/^\d{5,}$/.test(id.replace(/\.0$/, ''))) continue;
        const codes = dateCols.map((d) => ({ date: d.date, code: clean(row[d.c]).toUpperCase() })).filter((x) => x.code);
        const sum = {}; Object.keys(summary).forEach((k) => { const v = row[summary[k]]; sum[k] = k === 'status' ? clean(v) : num(v); });
        const values = {}; items.forEach((it) => { values[it.key] = it.kind === 'grade' && it.max == null ? clean(row[it.c]) : num(row[it.c]); });
        rows.push({ id: id.replace(/\.0$/, ''), name: clean(row[2]), nickname: clean(row[3]), codes, summary: sum, values });
      }
      sheets.push({ name, items, hasAttendance: dateCols.length > 0 || Object.keys(summary).length > 0, rows });
    });
    return { sheets };
  }

  /* How a sheet name is shown to students. Unknown names are shown as they are. */
  const CLASS_LABELS = { 'EFC': 'English for Communication', 'EWT': 'English for Wellness Tourism', 'MICE TBM': 'English for MICE (TBM)', 'MICE WTM': 'English for MICE (WTM)' };
  const classLabel = (sheetName) => CLASS_LABELS[clean(sheetName)] || clean(sheetName);

  /* One student's attendance record to publish, from the codes (P A E NC) and the sheet's own summary columns. */
  function attendanceOf(row, withStatus) {
    const codes = row.codes, count = (x) => codes.filter((c) => c.code === x).length;
    const s = row.summary || {};
    const pick = (v, fallback) => (typeof v === 'number' && isFinite(v) ? v : fallback);
    const out = {
      held: pick(s.held, codes.filter((c) => c.code !== 'NC').length),
      present: pick(s.present, count('P')), absent: pick(s.absent, count('A')), excused: pick(s.excused, count('E')),
      absentDates: codes.filter((c) => c.code === 'A').map((c) => c.date), excusedDates: codes.filter((c) => c.code === 'E').map((c) => c.date)
    };
    if (withStatus && s.status) out.status = s.status;
    return out;
  }
  /* The chosen score columns for one student: [{ g, l, v, o }]. Empty cells are left out. */
  function resultsOf(row, items) {
    const out = [];
    items.forEach((it) => {
      const v = row.values[it.key];
      if (v === null || v === undefined || v === '') return;
      const e = { g: it.group, l: it.name, v: v };
      if (it.max != null) e.o = it.max;
      out.push(e);
    });
    return out;
  }
  return { loadLibrary, parse, attendanceOf, resultsOf, classLabel };
})();
