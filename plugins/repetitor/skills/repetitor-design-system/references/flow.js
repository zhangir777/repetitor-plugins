// flow v3.0.0 — Flow boards in the teacher format. Paste AFTER prelude.js.
// Board (VERTICAL, gap 160, pad 120, fill bg)
//   «Заголовок»: Overline accent «FLOW · ПЛАСТИЛИН 2.0 · LIGHT» + H1 + Body/L muted (w 1400)
//   «Ряд · X»: «Подпись» (Overline muted + H3) + «Экраны» (HORIZONTAL, gap 0)
//     «Экран · NN · Имя» (w 390, gap 16): H5 name + 390x844 screen + Body/S muted description
//     «Стрелка · подпись» (w 150): Caption accent + line (rect 122x2 + triangle) between screens
// Dark board = darkCopy(light): clone + explicit mode Dark. Never redraw dark by hand.

async function mkBoard({ title, sub, name = 'Flow · Light', x, y = 0 }) {
  const b = await al(name, 'VERTICAL', figma.currentPage, 160);
  b.itemSpacing = 160; b.paddingTop = b.paddingBottom = b.paddingLeft = b.paddingRight = 120; await fill(b, 'bg');
  if (x === undefined) x = Math.max(0, ...figma.currentPage.children.filter(n => n !== b).map(n => n.x + n.width)) + 400;
  b.x = x; b.y = y;
  const h = await al('Заголовок', 'VERTICAL', b, 16);
  await txt(h, 'FLOW · ПЛАСТИЛИН 2.0 · LIGHT', 'Overline', 'accent');
  await txt(h, title, 'H1', 'text');
  if (sub) await txt(h, sub, 'BodyL', 'muted', 1400);
  ids.push(b.id); return b;
}
async function mkRow(board, overline, title) {
  const r = await al('Ряд · ' + title, 'VERTICAL', board, 40); r.itemSpacing = 40;
  const cap = await al('Подпись', 'VERTICAL', r, 8);
  await txt(cap, overline.toUpperCase(), 'Overline', 'muted');
  await txt(cap, title, 'H3', 'text');
  const scr = await al('Экраны', 'HORIZONTAL', r); scr.itemSpacing = 0;
  return scr;   // pass to mkStep / mkArrow / spacer
}
// returns { screen, body } — fill body with mk(...) instances; tab = Tab bar tab or null
async function mkStep(row, nn, name, desc, { tab = 'Главная' } = {}) {
  const col = await al(`Экран · ${String(nn).padStart(2, '0')} · ${name}`, 'VERTICAL', row, 16);
  await txt(col, name, 'H5', 'text');
  const r = await mkScreen(col, { name, tab });
  if (desc) await txt(col, desc, 'BodyS', 'muted', 390);
  return r;
}
async function mkArrow(row, label = '') {
  const a = await al('Стрелка · ' + label, 'VERTICAL', row, 8);
  a.counterAxisSizingMode = 'FIXED'; a.resize(150, a.height); a.paddingTop = 37; a.counterAxisAlignItems = 'CENTER';
  const t = await txt(a, label, 'Caption', 'accent', 140); t.textAlignHorizontal = 'CENTER';
  const line = await al('line', 'HORIZONTAL', a); line.counterAxisAlignItems = 'CENTER';
  const r = figma.createRectangle(); r.resize(122, 2); line.appendChild(r); await fill(r, 'accent');
  const p = figma.createPolygon(); p.pointCount = 3; p.resize(12, 10); line.appendChild(p); p.rotation = -90; await fill(p, 'accent');
  return a;
}
async function spacer(row, w = 150) {     // empty gap; 1230 = skip one screen+arrow+screen span
  const s = figma.createFrame(); s.name = 'spacer'; s.fills = []; s.resize(w, 10); row.appendChild(s); return s;
}
async function darkCopy(light, gap = 400) {
  const d = light.clone(); d.name = light.name.replace('Light', 'Dark'); d.x = light.x + light.width + gap; d.y = light.y;
  const coll = await figma.variables.getVariableCollectionByIdAsync(COLORS_COLLECTION);
  d.setExplicitVariableModeForCollection(coll, MODE_DARK);
  const o = d.findOne(n => n.type === 'TEXT' && n.characters.endsWith('· LIGHT')); if (o) o.characters = o.characters.replace('LIGHT', 'DARK');
  ids.push(d.id); return d;
}
