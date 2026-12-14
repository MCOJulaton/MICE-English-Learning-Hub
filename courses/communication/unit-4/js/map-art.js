/* ===================== UNIT 4 CAMPUS MAP PICTURE =====================
   Draws the imaginary school as one SVG picture: buildings, roads, trees and labels. Original art
   for this unit. The positions come from MAP in data.js, so routes and tap areas always match.
   MapArt(hide) returns the SVG text. Places listed in hide are drawn as a secret "?" plot.
   MapArt(hide, {school:'beach'}) draws one of the other schools in SCHOOLS (data.js).
   The same file also draws the printed worksheet maps. No ids, so many maps can share a page. */
(function(){
  'use strict';
  const INK = '#163B65';
  let D = new Set();   /* what is changed in the second picture (spot the difference) */
  let BLANK = false;   /* the printed map that groups write on */
  let LAND = '';       /* '' home campus, 'beach' or 'hill' */
  const r = (x, y, w, h, fill, rx, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${fill}" ${extra || ''}/>`;
  const c = (x, y, rad, fill, extra) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" ${extra || ''}/>`;
  const p = (d, fill, extra) => `<path d="${d}" fill="${fill || 'none'}" ${extra || ''}/>`;
  const t = (x, y, text, size, fill, extra) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="${fill || INK}" ${extra || ''}>${text}</text>`;

  /* ----- Small things ----- */
  const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx / 4}" fill="#000" opacity=".13"/>`;
  const tree = (x, y, s) => { s = s || 1; return shadow(x, y + 13 * s, 11 * s) + r(x - 2 * s, y + 2 * s, 4 * s, 11 * s, '#8A5A3B') + c(x, y - 3 * s, 11 * s, '#2F8F4E') + c(x - 4 * s, y - 6 * s, 5 * s, '#48AC62'); };
  const pine = (x, y, s) => { s = s || 1; return shadow(x, y + 14 * s, 9 * s) + r(x - 2 * s, y + 8 * s, 4 * s, 6 * s, '#8A5A3B') + p(`M${x} ${y - 18 * s}L${x + 11 * s} ${y + 9 * s}H${x - 11 * s}Z`, '#1F7A45') + p(`M${x} ${y - 18 * s}L${x} ${y + 9 * s}H${x - 11 * s}Z`, '#2F8F4E'); };
  const bush = (x, y) => c(x - 6, y, 6, '#48AC62') + c(x + 6, y, 6, '#48AC62') + c(x, y - 4, 7, '#56B86C');
  const flower = (x, y, col) => c(x, y, 3, col) + c(x, y, 1.2, '#FFF3B0');
  const windows = (x, y, cols, rows, dx, dy, w, h, fill) => { let s = ''; for(let i = 0; i < cols; i++) for(let j = 0; j < rows; j++) s += r(x + i * dx, y + j * dy, w, h, fill || '#BFE3EF', 1, 'stroke="#fff" stroke-width="1.5"'); return s; };
  const car = (x, y, col) => r(x, y + 6, 36, 13, col, 5) + p(`M${x + 7} ${y + 6}l5-7h12l6 7z`, col) + r(x + 13, y + 1, 6, 5, '#D6ECF5') + r(x + 21, y + 1, 6, 5, '#D6ECF5') + c(x + 9, y + 19, 4.5, '#2B2B2B') + c(x + 27, y + 19, 4.5, '#2B2B2B');
  const moto = (x, y, col) => c(x, y + 9, 5, '#2B2B2B') + c(x + 17, y + 9, 5, '#2B2B2B') + p(`M${x} ${y + 9}l5-8h9l3 8z`, col) + p(`M${x + 13} ${y + 1}l4-6`, 'none', 'stroke="#2B2B2B" stroke-width="2.5"');
  const person = (x, y, col) => c(x, y - 9, 4, '#C98A5E') + r(x - 4, y - 5, 8, 11, col, 3) + p(`M${x - 2} ${y + 6}v7M${x + 2} ${y + 6}v7`, 'none', `stroke="${INK}" stroke-width="2.5"`);

  const palm = (x, y, s) => { s = s || 1; return shadow(x, y + 15 * s, 11 * s) + p(`M${x + 2 * s} ${y + 15 * s}q-5 -15 0 -28`, 'none', `stroke="#9A6B45" stroke-width="${5 * s}" stroke-linecap="round"`) + p(`M${x + 2 * s} ${y - 13 * s}q-12 -9 -19 4M${x + 2 * s} ${y - 13 * s}q12 -9 19 4M${x + 2 * s} ${y - 13 * s}q-4 -13 -14 -9M${x + 2 * s} ${y - 13 * s}q4 -13 14 -9`, 'none', `stroke="#1F8A55" stroke-width="${5 * s}" stroke-linecap="round"`) + c(x + 2 * s, y - 11 * s, 3.5 * s, '#8A5A3B'); };

  /* ----- A name tag under each place ----- */
  const tag = (b, name) => { const w = Math.min(b.w - 4, Math.round(name.length * 12.4) + 22), x = b.x + b.w / 2; return r(x - w / 2, b.y + b.h - 30, w, 29, '#fff', 9, `stroke="${INK}" stroke-width="2.5"`) + t(x, b.y + b.h - 9, name, 20.5); };

  /* ----- The eight places. b is the place box; each drawing sits above its name tag. ----- */
  const ART = {
    main(b){
      const x = b.x + 8, y = b.y + 22, w = b.w - 16, mid = b.x + b.w / 2;
      return shadow(mid, b.y + b.h - 30, w / 2) +
        r(x, y + 26, w, 62, '#F2C078') + p(`M${x - 6} ${y + 28}l14-18h${w - 16}l14 18z`, '#C8553D') +
        windows(x + 9, y + 36, 3, 2, 22, 24, 13, 16) + windows(x + w - 66, y + 36, 3, 2, 22, 24, 13, 16) +
        r(mid - 42, y + 14, 84, 74, '#FBE3B5') + p(`M${mid - 50} ${y + 18}L${mid} ${y - 12}L${mid + 50} ${y + 18}Z`, '#A93F2B') + c(mid, y + 5, 8, '#fff') +
        [-32, -12, 12, 32].map(d => r(mid + d - 4, y + 24, 8, 46, '#fff')).join('') + r(mid - 9, y + 56, 18, 32, '#7A4A2A', 8) +
        r(mid - 52, y + 86, 104, 6, '#D9D3C7') +
        (D.has('flag') ? '' : p(`M${mid} ${y - 12}v-20`, 'none', `stroke="${INK}" stroke-width="3"`) + r(mid + 1, y - 32, 24, 14, '#B23A48') + r(mid + 1, y - 28, 24, 6, '#fff') + r(mid + 1, y - 27, 24, 4, INK));
    },
    classroom(b){
      const x = b.x + 8, y = b.y + 16, w = b.w - 16;
      let s = shadow(b.x + b.w / 2, b.y + b.h - 30, w / 2) + r(x, y + 10, w, 84, '#F6E3C5') + p(`M${x - 7} ${y + 13}l12-17h${w - 10}l12 17z`, '#D9740F');
      [0, 1, 2].forEach(i => { const fy = y + 18 + i * 25; s += r(x + 4, fy, w - 8, 18, '#8FC1D8', 1) + [0, 1, 2, 3].map(k => r(x + 10 + k * (w - 20) / 4, fy + 3, (w - 44) / 4, 15, '#7A4A2A', 1)).join('') + r(x - 3, fy + 16, w + 6, 6, '#fff') ; });
      return s + bush(x + 4, y + 96) + bush(x + w - 4, y + 96);
    },
    field(b){
      const x = b.x, y = b.y + 2, w = b.w, h = b.h - 8, gx = x + 36, gy = y + 20, gw = w - 72, gh = h - 40;
      return r(x + 4, y, w - 8, h, '#D9694A', h / 2) + r(x + 16, y + 9, w - 32, h - 18, 'none', (h - 18) / 2, 'stroke="#fff" stroke-width="1.6"') +
        r(gx, gy, gw, gh, '#4FA45A', 4) + [0, 2, 4, 6].map(i => r(gx + i * gw / 8, gy, gw / 8, gh, '#5BB566')).join('') +
        r(gx + 4, gy + 4, gw - 8, gh - 8, 'none', 2, 'stroke="#fff" stroke-width="2"') + p(`M${gx + gw / 2} ${gy + 4}v${gh - 8}`, 'none', 'stroke="#fff" stroke-width="2"') + c(gx + gw / 2, gy + gh / 2, 16, 'none', 'stroke="#fff" stroke-width="2"') +
        r(gx + 4, gy + gh / 2 - 18, 20, 36, 'none', 0, 'stroke="#fff" stroke-width="2"') + r(gx + gw - 24, gy + gh / 2 - 18, 20, 36, 'none', 0, 'stroke="#fff" stroke-width="2"') +
        person(gx + 60, gy + 34, '#D9740F') + person(gx + gw - 62, gy + 40, '#1D5FA8') + c(gx + gw / 2 + 30, gy + 46, 4.5, '#fff', `stroke="${INK}" stroke-width="1.5"`);
    },
    library(b){
      const x = b.x + 10, y = b.y + 8, w = b.w - 20, mid = b.x + b.w / 2;
      let s = shadow(mid, b.y + b.h - 30, w / 2) + r(x, y + 20, 46, 84, '#C8553D', 2) + r(x + w - 46, y + 20, 46, 84, '#C8553D', 2) +
        windows(x + 8, y + 32, 2, 3, 18, 22, 11, 15) + windows(x + w - 37, y + 32, 2, 3, 18, 22, 11, 15) +
        r(x + 40, y + 8, w - 80, 96, '#2E6DA4', 3) + r(x + 34, y + 2, w - 68, 10, INK, 3);
      for(let i = 0; i < 6; i++) s += r(x + 47 + i * (w - 94) / 6, y + 34, (w - 94) / 6 - 3, 58, '#9FD3EA', 1);
      s += p(`M${x + 60} ${y + 88}l40-52M${x + 92} ${y + 90}l28-36`, 'none', 'stroke="#fff" stroke-width="3" opacity=".7"');
      /* an open book sign */
      if(!D.has('sign')) s += r(mid - 24, y + 10, 48, 24, '#fff', 4) + p(`M${mid} ${y + 16}c-7-5-13-5-18-2v14c6-3 12-2 18 2c6-4 12-5 18-2v-14c-5-3-11-3-18 2z`, '#FBE3B5', `stroke="${INK}" stroke-width="2"`) + p(`M${mid} ${y + 16}v14`, 'none', `stroke="${INK}" stroke-width="2"`);
      return s + r(mid - 13, y + 78, 26, 26, INK, 3);
    },
    cafeteria(b){
      const x = b.x + 12, y = b.y + 10, w = b.w - 24, mid = b.x + b.w / 2;
      let s = shadow(mid, b.y + b.h - 30, w / 2) + r(x, y + 20, w, 80, '#FFE9B8') + r(x - 5, y + 8, w + 10, 16, '#8A5A3B', 4) + windows(x + 12, y + 56, 2, 1, 26, 0, 20, 24) + windows(x + w - 58, y + 56, 2, 1, 26, 0, 20, 24) + r(mid - 12, y + 58, 24, 42, '#7A4A2A', 3);
      for(let i = 0; i < 8; i++) s += p(`M${x - 4 + i * (w + 8) / 8} ${y + 34}h${(w + 8) / 8}v12a${(w + 8) / 16} 8 0 0 1 -${(w + 8) / 8} 0z`, i % 2 ? '#fff' : D.has('awning') ? '#2E6DA4' : '#D9694A');
      /* fork and spoon sign */
      s += c(mid, y + 17, 16, '#fff', `stroke="${INK}" stroke-width="2.5"`) + p(`M${mid - 6} ${y + 8}v18M${mid - 10} ${y + 8}v6a4 4 0 0 0 8 0v-6M${mid + 7} ${y + 16}v10`, 'none', `stroke="${INK}" stroke-width="2.6" stroke-linecap="round"`) + `<ellipse cx="${mid + 7}" cy="${y + 12}" rx="4" ry="5.5" fill="${INK}"/>`;
      return s;
    },
    restroom(b){
      const x = b.x + 18, y = b.y + 14, w = b.w - 36, mid = b.x + b.w / 2;
      const man = (mx) => c(mx, y + 44, 6, '#1D5FA8') + r(mx - 7, y + 52, 14, 20, '#1D5FA8', 3) + p(`M${mx - 3} ${y + 72}v13M${mx + 3} ${y + 72}v13`, 'none', 'stroke="#1D5FA8" stroke-width="4.5"');
      const woman = (mx) => c(mx, y + 44, 6, '#B23A48') + p(`M${mx - 5} ${y + 52}h10l6 22h-22z`, '#B23A48') + p(`M${mx - 3} ${y + 72}v13M${mx + 3} ${y + 72}v13`, 'none', 'stroke="#B23A48" stroke-width="4.5"');
      return shadow(mid, b.y + b.h - 30, w / 2) + r(x, y + 16, w, 82, '#E8F1F4', 3, `stroke="#9FB6C4" stroke-width="2"`) + r(x - 6, y + 6, w + 12, 16, '#0F766E', 4) +
        man(mid - 24) + woman(mid + 24) + p(`M${mid} ${y + 34}v54`, 'none', `stroke="${INK}" stroke-width="2.5"`) + t(mid, y + 35, 'WC', 15);
    },
    parking(b){
      const x = b.x + 4, y = b.y + 4, w = b.w - 8, h = b.h - 14;
      let s = r(x, y, w, h, '#7F8A97', 10);
      for(let i = 0; i <= 5; i++) s += p(`M${x + 16 + i * 46} ${y + 8}v38`, 'none', 'stroke="#fff" stroke-width="2.5"');
      s += car(x + 21, y + 14, '#D9694A') + car(x + 67, y + 14, '#F4C542') + (D.has('car') ? '' : car(x + 159, y + 14, '#2E6DA4')) + car(x + 205, y + 14, '#fff');
      s += moto(x + 24, y + 60, '#D9740F') + moto(x + 56, y + 60, '#1D5FA8') + moto(x + 186, y + 60, '#B23A48') + moto(x + 218, y + 60, '#2F8F4E');
      return s + r(x + w - 36, y - 6, 30, 30, '#1D5FA8', 5, 'stroke="#fff" stroke-width="2.5"') + t(x + w - 21, y + 17, 'P', 22, '#fff');
    },
    office(b){
      const x = b.x + 34, y = b.y + 8, w = b.w - 68, mid = b.x + b.w / 2;
      return shadow(mid, b.y + b.h - 30, w / 2) + r(x, y + 24, w, 68, '#DCE8F5') + p(`M${x - 10} ${y + 27}L${mid} ${y - 2}L${x + w + 10} ${y + 27}Z`, D.has('roof') ? '#C8553D' : '#1D5FA8') +
        windows(x + 12, y + 40, 3, 1, 24, 0, 16, 22) + windows(x + w - 76, y + 40, 3, 1, 24, 0, 16, 22) + r(mid - 13, y + 54, 26, 38, '#7A4A2A', 3) +
        /* a paper sign */
        c(mid, y + 27, 15, '#fff', `stroke="${INK}" stroke-width="2.5"`) + r(mid - 6, y + 19, 12, 16, 'none', 1, `stroke="${INK}" stroke-width="2"`) + p(`M${mid - 3} ${y + 24}h6M${mid - 3} ${y + 28}h6`, 'none', `stroke="${INK}" stroke-width="1.6"`) +
        bush(x - 14, y + 90) + bush(x + w + 14, y + 90);
    }
  };

  const secret = b => r(b.x + 6, b.y + 6, b.w - 12, b.h - 12, '#FFF6E5', 14, 'stroke="#D9740F" stroke-width="4" stroke-dasharray="12 9"') + t(b.x + b.w / 2, b.y + b.h / 2 + 22, '?', 66, '#D9740F');

  /* ----- Ground, paths, roads ----- */
  function ground(){
    const W = MAP.w, H = MAP.h, road = '#8C96A3';
    const land = LAND === 'beach' ? ['#F1DCA2', '#F8EAC2'] : LAND === 'hill' ? ['#72B368', '#85C276'] : ['#8ECF6E', '#9BD87A'];
    let s = r(0, 0, W, H, land[0]);
    s += [[20, 60, 70, 40], [860, 120, 60, 50], [70, 560, 80, 46], [330, 150, 60, 30], [610, 640, 90, 40]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${land[1]}"/>`).join('');
    if(LAND === 'beach') s += p('M886 0q-14 40 0 80t0 80t0 80t0 80t0 80t0 80t0 80t0 80h14v-640z', '#4FB3D9') + p('M886 0q-14 40 0 80t0 80t0 80t0 80t0 80t0 80t0 80t0 80', 'none', 'stroke="#fff" stroke-width="4"');
    /* footpaths from the roads to the doors */
    s += p('M237 165v18M450 165v18M697 162v20M265 395v17M590 395v17M772 395v17', 'none', 'stroke="#F4E8CB" stroke-width="22"');
    /* side walks, then roads */
    MAP.roads.forEach(q => { s += r(q.x - 6, q.y - 6, q.w + 12, q.h + 12, '#F4E8CB', 6); });
    MAP.roads.forEach(q => { s += r(q.x, q.y, q.w, q.h, road); });
    s += p('M50 207.5H412M488 207.5H850M50 437.5H412M488 437.5H850', 'none', 'stroke="#fff" stroke-width="3" stroke-dasharray="18 14"');
    s += p('M450 245v155M450 475v130', 'none', 'stroke="#fff" stroke-width="3" stroke-dasharray="18 14"');
    /* crosswalks where the main road meets the two roads */
    [180, 410].forEach(y => { for(let i = 0; i < 5; i++) s += r(425 + i * 11, y + 6, 6, 43, '#fff'); });
    return s;
  }

  function scenery(){
    let s = '';
    [[62, 70], [78, 130], [875, 60], [872, 160], [64, 300], [92, 372], [878, 300], [870, 372], [70, 492], [812, 480], [860, 492], [96, 158]].forEach(([x, y], i) => { s += LAND === 'beach' ? palm(x > 860 ? x - 16 : x, y, 1.1) : LAND === 'hill' ? pine(x, y, i % 3 ? 1.15 : 1.35) : i % 3 === 2 ? pine(x, y, 1.1) : tree(x, y, 1.15); });
    [[34, 130], [36, 250], [34, 345], [866, 250], [884, 520], [30, 505], [112, 290], [408, 120], [534, 110], [532, 40], [412, 40]].forEach(([x, y], i) => { s += LAND === 'beach' ? palm(x > 860 ? x - 14 : x, y, .75) : LAND === 'hill' || i % 2 === 0 ? pine(x, y, .8) : tree(x, y, .8); });
    [[405, 162], [492, 162], [105, 240], [110, 396], [690, 396], [860, 392], [408, 396], [488, 396], [408, 618], [492, 618], [785, 618]].forEach(([x, y]) => { s += bush(x, y); });
    [[52, 180, '#fff'], [60, 176, '#F4C542'], [100, 620, '#fff'], [112, 614, '#E86A9A'], [126, 621, '#F4C542'], [846, 215, '#fff'], [400, 245, '#E86A9A'], [500, 245, '#F4C542'], [395, 470, '#fff'], [505, 470, '#E86A9A']].forEach(a => { s += flower(a[0], a[1], a[2]); });
    /* a fountain on the left and a pond on the right */
    if(!D.has('fountain') && !BLANK) s += `<ellipse cx="72" cy="555" rx="40" ry="24" fill="#D9D3C7"/><ellipse cx="72" cy="553" rx="32" ry="18" fill="#7CCBEA"/>` + r(69, 528, 6, 24, '#D9D3C7', 2) + p('M72 530q-16-14-22 8M72 530q16-14 22 8M72 530v-12', 'none', 'stroke="#fff" stroke-width="3" stroke-linecap="round"');
    if(!BLANK) s += `<ellipse cx="838" cy="565" rx="50" ry="34" fill="#F4E8CB"/><ellipse cx="838" cy="565" rx="43" ry="28" fill="#5DB9E0"/><path d="M812 560q10-6 20 0M842 576q9-6 18 0" fill="none" stroke="#fff" stroke-width="2.5"/>` + c(852, 558, 6, '#fff') + c(857, 553, 4, '#fff') + p('M860 553l6 2-6 2z', '#D9740F');
    /* cars and people */
    if(!BLANK) s += car(150, 196, '#D9694A') + car(690, 426, '#F4C542') + car(250, 440, '#2E6DA4') + car(760, 184, '#fff');
    s += person(108, 190, '#1D5FA8') + person(410, 312, '#D9740F') + person(492, 470, '#B23A48') + person(640, 462, '#0F766E');
    return s;
  }

  function gate(){
    return r(408, 596, 14, 42, '#C8553D', 3) + r(478, 596, 14, 42, '#C8553D', 3) + r(404, 590, 22, 9, '#A93F2B', 2) + r(474, 590, 22, 9, '#A93F2B', 2) +
      r(500, 610, 128, 28, '#fff', 9, `stroke="${INK}" stroke-width="2.5"`) + t(564, 630, 'Main Gate', 19);
  }

  const plot = b => r(b.x + 6, b.y + 6, b.w - 12, b.h - 12, '#fff', 14, `stroke="${INK}" stroke-width="3" stroke-dasharray="10 8"`) + p(`M${b.x + 24} ${b.y + b.h - 28}h${b.w - 48}`, 'none', 'stroke="#9AA9B8" stroke-width="2.5"');

  function art(hide, opts){
    const hidden = hide || [];
    D = new Set((opts && opts.diff) || []); BLANK = !!(opts && opts.blank);
    LAND = (opts && opts.school) || '';
    const boxes = placesAt(LAND);
    let s = ground() + scenery();
    Object.keys(boxes).forEach(k => {
      const b = boxes[k];
      s += BLANK ? plot(b) : hidden.includes(k) ? secret(b) : ART[k](b) + tag(b, PLACES.find(x => x.key === k).word);
    });
    s += gate();
    if(BLANK) s += r(368, 564, 164, 32, '#fff', 10, 'stroke="#B35A12" stroke-width="2.5"') + t(450, 587, '★ You are here', 20, '#B35A12');
    return `<svg class="u4-art" viewBox="0 0 ${MAP.w} ${MAP.h}" xmlns="http://www.w3.org/2000/svg" width="${MAP.w}" height="${MAP.h}" aria-hidden="true">${s}</svg>`;
  }

  if(typeof window !== 'undefined') window.MapArt = art;
  if(typeof module !== 'undefined') module.exports = art;
})();
