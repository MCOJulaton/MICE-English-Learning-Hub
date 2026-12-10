/* Flat pictures that only Unit 11 needs: prepositions (ball and box), places on the map, and a few small icons. */
const escAttr = s => String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function prepDiagram(id){
  const N='#163B65', R='#E85D75', BX='#C99A5B', BL='#DDB77E';
  const ball = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${R}" stroke="${N}" stroke-width="3"/><path d="M${cx - r * .55} ${cy - r * .35} Q${cx} ${cy - r * .9} ${cx + r * .5} ${cy - r * .45}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`;
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${BX}" stroke="${N}" stroke-width="3"/><rect x="${x}" y="${y}" width="${w}" height="10" fill="${BL}" stroke="${N}" stroke-width="3"/>`;
  let inner = '';
  if(id === 'in') inner = ball(120, 52, 15) + box(85, 58, 70, 42);
  if(id === 'on') inner = box(85, 56, 70, 44) + ball(120, 40, 16);
  if(id === 'next') inner = box(55, 52, 70, 48) + ball(168, 84, 16);
  if(id === 'between') inner = box(25, 52, 62, 48) + box(153, 52, 62, 48) + ball(120, 84, 16);
  if(id === 'behind') inner = ball(148, 56, 17) + box(80, 48, 70, 52);
  if(id === 'front') inner = box(85, 36, 70, 48) + ball(122, 88, 17);
  return `<svg viewBox="0 0 240 118" class="prep-svg" role="img" aria-label="${escAttr(PREPS.find(p=>p.id === id).say)}"><line x1="8" y1="102" x2="232" y2="102" stroke="#9AA8B5" stroke-width="3" stroke-linecap="round"/>${inner}</svg>`;
}

function placeIcon(id, size){
  size = size || 64;
  const N='#163B65', T='#0F766E', TL='#3FA89E', O='#D9740F', L='#EAF0F6', G='#4CA36B', B='#8B5E3C', Y='#F5C16C', W='#6EC1E4', R='#D9534F';
  const parts = {
    park: `<g transform="translate(2 4) scale(.72)">${homeIcon('tree', 100, true)}</g><g transform="translate(34 40) scale(.62)">${homeIcon('bench', 100, true)}</g><rect x="4" y="88" width="92" height="6" rx="3" fill="#7BC47F"/>`,
    coffee: `<path d="M18 38 H70 V62 Q70 82 50 82 H38 Q18 82 18 62Z" fill="#fff" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M70 46 H78 Q88 46 88 56 Q88 66 78 66 H68" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/><rect x="24" y="44" width="40" height="10" fill="${B}"/><rect x="10" y="84" width="68" height="6" rx="3" fill="${N}"/><path d="M32 30 q-5 -6 0 -12 M46 30 q-5 -6 0 -12 M58 30 q-5 -6 0 -12" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/>`,
    bank: `<path d="M8 36 L50 10 L92 36Z" fill="${T}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><rect x="12" y="38" width="76" height="6" fill="${N}"/><g fill="${L}" stroke="${N}" stroke-width="3"><rect x="18" y="46" width="9" height="32"/><rect x="38" y="46" width="9" height="32"/><rect x="58" y="46" width="9" height="32"/><rect x="76" y="46" width="9" height="32"/></g><rect x="8" y="80" width="84" height="10" rx="2" fill="${N}"/><circle cx="50" cy="26" r="6" fill="${Y}" stroke="${N}" stroke-width="2.5"/>`,
    university: `<path d="M50 14 L94 34 L50 54 L6 34Z" fill="${N}"/><path d="M26 46 V62 Q50 76 74 62 V46 L50 58Z" fill="${T}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M90 36 V62" stroke="${O}" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="66" r="5" fill="${O}"/><rect x="14" y="82" width="72" height="8" rx="2" fill="${N}"/>`,
    busstop: `<rect x="14" y="30" width="72" height="44" rx="9" fill="${Y}" stroke="${N}" stroke-width="4"/><rect x="22" y="38" width="22" height="16" rx="2" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="50" y="38" width="22" height="16" rx="2" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="14" y="58" width="72" height="5" fill="${N}"/><circle cx="32" cy="76" r="8" fill="${N}"/><circle cx="68" cy="76" r="8" fill="${N}"/><circle cx="32" cy="76" r="3" fill="#fff"/><circle cx="68" cy="76" r="3" fill="#fff"/><rect x="86" y="14" width="5" height="76" fill="${N}"/><rect x="78" y="8" width="22" height="14" rx="3" fill="${R}"/>`,
    supermarket: `<path d="M6 22 H22 L34 66 H80 L90 36 H26" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 40 H88 L80 64 H34Z" fill="${G}" opacity=".85"/><circle cx="40" cy="80" r="7" fill="${N}"/><circle cx="74" cy="80" r="7" fill="${N}"/>`,
    mall: `<rect x="8" y="28" width="84" height="58" rx="3" fill="${L}" stroke="${N}" stroke-width="4"/><path d="M6 28 H94 V40 H6Z" fill="${O}" stroke="${N}" stroke-width="3"/><g stroke="${N}" stroke-width="2"><path d="M20 28 V40 M34 28 V40 M48 28 V40 M62 28 V40 M76 28 V40"/></g><rect x="16" y="50" width="18" height="16" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="66" y="50" width="18" height="16" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="40" y="52" width="20" height="34" fill="${B}" stroke="${N}" stroke-width="2.5"/><rect x="30" y="10" width="40" height="14" rx="3" fill="${T}"/><circle cx="40" cy="17" r="3" fill="#fff"/><circle cx="50" cy="17" r="3" fill="#fff"/><circle cx="60" cy="17" r="3" fill="#fff"/>`,
    hospital: `<rect x="12" y="24" width="76" height="64" rx="4" fill="#fff" stroke="${N}" stroke-width="4"/><path d="M42 36 H58 V48 H70 V62 H58 V74 H42 V62 H30 V48 H42Z" fill="${R}"/><rect x="40" y="76" width="20" height="12" fill="${N}"/><rect x="18" y="30" width="10" height="8" fill="${W}"/><rect x="72" y="30" width="10" height="8" fill="${W}"/><rect x="8" y="88" width="84" height="5" rx="2" fill="${N}"/>`
  };
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${parts[id] || ''}</svg>`;
}

const MINI = {
  frame: '<rect x="12" y="18" width="76" height="62" rx="4" fill="#F5C16C" stroke="#163B65" stroke-width="5"/><rect x="22" y="28" width="56" height="42" fill="#fff"/><circle cx="36" cy="40" r="6" fill="#D9740F"/><path d="M22 70 L44 48 L56 60 L64 52 L78 70Z" fill="#4CA36B"/>',
  plan: '<rect x="10" y="14" width="80" height="72" fill="#fff" stroke="#163B65" stroke-width="6"/><path d="M10 46 H90 M44 14 V46 M62 46 V86" stroke="#163B65" stroke-width="4"/><path d="M26 46 h12 M62 62 v12" stroke="#fff" stroke-width="6"/>',
  aircon: '<rect x="8" y="22" width="84" height="32" rx="8" fill="#fff" stroke="#163B65" stroke-width="4"/><path d="M18 44 H82" stroke="#163B65" stroke-width="3"/><g stroke="#6EC1E4" stroke-width="4" fill="none" stroke-linecap="round"><path d="M28 62 q-6 10 0 20"/><path d="M50 62 q-6 10 0 20"/><path d="M72 62 q-6 10 0 20"/></g>'
};
/* Any Unit 11 picture by name: a mini icon first, then the shared home icons. */
function u11Icon(id, size){
  size = size || 56;
  return MINI[id] ? `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${MINI[id]}</svg>` : homeIcon(id, size);
}
