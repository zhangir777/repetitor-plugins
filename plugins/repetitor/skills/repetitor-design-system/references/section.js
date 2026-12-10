// section.js v3.3.32 — paste AFTER prelude.js. Lesson 8 layout: one feature = one Figma Section.
// Grid: column 1100, row = tallest screen + 600. Dark screen left at pos(), Light clone at x+415.
// Codes: lane letter + step (A1, B2), same as in the brief and FigJam. Names: «<Раздел> / <код> · <имя> · <тема>».
// Typical run (each step can be its own use_figma call; everything is found again by name):
//   const sec = await mkSection('Оплата урока — флоу', 'Ученик оплачивает урок после выбора времени');
//   await lane(sec, 'A', 'Основной путь', 0);
//   const { body } = await mkFlowScreen(sec, { area:'Оплата', code:'A1', name:'Выбор способа', when:'нажал «Оплатить»',
//                                             notes:['Kaspi по умолчанию'], row:0, col:0, tab:null });
//   ...fill body with mk()...  then  await pairAll(sec);  await link(sec, 'A1', 'A2', 'Нажал «Оплатить»');  fit(sec);
const COL = 1100, ROW_GAP = 600, LIGHT_DX = 415, Y0 = 400;
let ROW_H = 844;                                     // set to the tallest screen of the section before building
const pos = (row, col) => ({ x: 100 + col * COL, y: Y0 + row * (ROW_H + ROW_GAP) });
const ARROW_SRC = '436:3';                           // «Arrow · source» on _service: connector pasted from FigJam

// New section to the right of everything on the current page. Header Heading XL at x100 y40.
async function mkSection(title, sub) {
  const page = figma.currentPage;
  const right = page.children.reduce((m, n) => Math.max(m, n.x + n.width), 0);
  const sec = figma.createSection(); sec.name = title; page.appendChild(sec);
  sec.x = right ? right + 400 : 0; sec.y = 0; sec.resizeWithoutConstraints(3000, 2000);
  const h = await mk('Heading', { Size: 'XL', Заголовок: title, Текст: sub || '', 'Показать текст': !!sub }, sec);
  h.name = 'Заголовок секции'; h.x = 100; h.y = 40; ids.push(sec.id, h.id);
  return sec;
}
const getSec = async id => figma.getNodeByIdAsync(id);

// Lane (row) title: Heading L, 190 px above the screens, width of the Dark+Light pair (805) so long names stay on one line.
async function lane(sec, letter, name, row, col = 0) {
  const p = pos(row, col);
  const h = await mk('Heading', { Size: 'L', Заголовок: letter + ' · ' + name, 'Показать текст': false }, sec);
  h.name = 'Ряд ' + letter; h.resize(805, h.height); h.x = p.x; h.y = p.y - 190; ids.push(h.id);
  return h;
}

// Dark screen + label (Heading M «код · имя» / «Когда: …», bottom 18 px above, width 480) + notes (32 below, 12 apart).
// under:'A3' = next row of the same path: Dark goes exactly under Light(A3) (x+415), so the DOWN arrow is vertical.
// Use under only for a path's LAST step in that row (nothing at col+1 of the row above), else screens collide.
async function mkFlowScreen(sec, { area, code, name, when = '', notes = [], row, col = 0, tab = null, under, deco }) {
  const p = pos(row, col);
  if (under) p.x = findScreen(sec, under, 'Dark').x + LIGHT_DX;
  const { screen, body } = await mkScreen(sec, { name: `${area} / ${code} · ${name} · Dark`, tab, ...(deco ? { deco } : {}) });
  const coll = await figma.variables.getVariableCollectionByIdAsync(COLORS_COLLECTION);
  screen.setExplicitVariableModeForCollection(coll, MODE_DARK);
  screen.x = p.x; screen.y = p.y;
  const lb = await mk('Heading', { Size: 'M', Заголовок: `${code} · ${name}`, Текст: 'Когда: ' + when,
                                   'Показать текст': !!when }, sec);
  lb.name = 'Подпись ' + code; lb.resize(480, lb.height); lb.x = p.x; lb.y = p.y - 18 - lb.height;
  ids.push(screen.id, lb.id);
  await placeNotes(sec, code, notes);
  return { screen, body };
}
async function placeNotes(sec, code, notes) {
  const s = findScreen(sec, code, 'Dark'); let y = s.y + s.height + 32;
  for (const t of notes) {
    const n = await mk('Note', { Текст: t }, sec); n.name = 'Заметка ' + code;
    n.resize(320, n.height); n.x = s.x; n.y = y; y += n.height + 12; ids.push(n.id);
  }
}
function findScreen(sec, code, theme) {
  const s = sec.findChild(n => n.type === 'FRAME' && n.name.includes(' / ' + code + ' · ') && n.name.endsWith(' · ' + theme));
  if (!s) throw new Error('No screen ' + code + ' · ' + theme + ' in ' + sec.name);
  return s;
}

// After all Dark screens are filled: Light clone at x+415 with MODE_LIGHT. Skips screens that already have one.
async function pairAll(sec) {
  const coll = await figma.variables.getVariableCollectionByIdAsync(COLORS_COLLECTION), out = [];
  for (const d of sec.children.filter(n => n.type === 'FRAME' && n.name.endsWith(' · Dark'))) {
    const ln = d.name.replace(/ · Dark$/, ' · Light');
    if (sec.findChild(n => n.name === ln)) continue;
    const l = d.clone(); sec.appendChild(l); l.name = ln; l.x = d.x + LIGHT_DX; l.y = d.y;
    l.setExplicitVariableModeForCollection(coll, MODE_LIGHT); out.push(l.id); ids.push(l.id);
  }
  return out;
}

// Arrow = clone of the FigJam connector (STRAIGHT, 4 px, head at the end, accent). Empty label = system transition.
// RIGHT (default): Light(from) right edge -> Dark(to) left edge. Also for a branch: its first screen is in the
//   next column one row lower, so the line runs through the empty gap between columns.
// DOWN: Light(from) bottom -> Dark(to) top, only for a screen placed with under:from (vertical line).
async function link(sec, from, to, label = '', dir = 'RIGHT') {
  await loadDS();
  const src = await figma.getNodeByIdAsync(ARROW_SRC); if (!src) throw new Error('No arrow source ' + ARROW_SRC);
  const a = src.clone(); sec.appendChild(a);
  const f = findScreen(sec, from, 'Light'), t = findScreen(sec, to, 'Dark');
  const [m1, m2] = dir === 'DOWN' ? ['BOTTOM', 'TOP'] : ['RIGHT', 'LEFT'];
  a.connectorStart = { endpointNodeId: f.id, magnet: m1 };
  a.connectorEnd = { endpointNodeId: t.id, magnet: m2 };
  // Load both fonts before a.text.characters: a fresh connector label is Inter Medium, the cloned 436:3 label is Nunito ExtraBold 16 (kept)
  for (const fn of [{ family: 'Inter', style: 'Medium' }, { family: 'Nunito', style: 'ExtraBold' }]) await figma.loadFontAsync(fn);
  a.text.characters = label;
  a.name = 'Arrow · ' + (label || from + '→' + to); ids.push(a.id);
  return a;
}

// Grow the section to cover its content + 100 px.
function fit(sec) {
  let w = 0, h = 0;
  for (const n of sec.children) { w = Math.max(w, n.x + n.width); h = Math.max(h, n.y + n.height); }
  sec.resizeWithoutConstraints(w + 100, h + 100);
}
