// Флоу (v1.32.0). Вставляй ПОСЛЕ prelude.js в каждый вызов use_figma, который строит флоу.
// Результат как в примерах: секция-холст, в ней пары экранов «тёмная слева, светлая справа», над каждым кадром имя
// «A1 · Главная · тёмная», под парой голубая заметка ⓘ «что происходит на экране», между парами синие стрелки 4 px
// (accent/default, наконечник ARROW_LINES, как инструмент Arrow в Figma) с подписью действия («нажал «Записаться»»).
// API:
//   const flow = await mkFlow('Запись к репетитору', 'Поиск → профиль → время → оплата → готово');   // новая секция
//   const flow = await figma.getNodeByIdAsync('<id секции>');                                        // следующий вызов
//   await mkFlowRow(flow, 0, 'A · Поиск и выбор');                                                     // заголовок ряда
//   const s = await mkScreen(flow, 'Главная', { tab: 1 });  // кадр 390×844 c Header/TabBar, вернёт { screen, content }
//   ...собери content из компонентов...
//   await mkStep(flow, s.screen, { code: 'A1', name: 'Главная', note: 'Ученик видит ближайший урок и ищет репетитора.', col: 0, row: 0 });
//   await mkArrow(flow, 'A1', 'A2', 'нажал «Найти»');       // после того как оба шага стоят
//   await fitFlow(flow);                                     // в последнем вызове: подогнать секцию
const FLOW = { W: 390, H: 844, PAIR_GAP: 40, COL_GAP: 280, ROW_GAP: 320, PAD: 120, TOP: 320, LABEL: 36, NOTE_GAP: 24 };
const FLOW_PAIR_W = FLOW.W * 2 + FLOW.PAIR_GAP;   // 820
const flowRadius = async (n, id) => { for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(n, f, await V(id)); };
// mkFlow(title, subtitle): секция на текущей странице ниже всего, что на ней есть. Фон surface/muted (режим страницы Light).
const mkFlow = async (title, subtitle) => {
  const page = figma.currentPage;
  const bottom = page.children.reduce((m, n) => Math.max(m, n.y + n.height), 0);
  const sec = figma.createSection(); sec.name = 'FLOW · ' + title; page.appendChild(sec);
  sec.x = 0; sec.y = page.children.length > 1 ? bottom + 400 : 0; sec.resizeWithoutConstraints(3000, 1600);
  bindFill(sec, await V('1:49'));
  const t = await mkText('flow-title', title, '32797a5d5eb17300effce210b66b98a8da6cff26'); sec.appendChild(t); t.x = FLOW.PAD; t.y = 80;
  if (subtitle) { const s = await mkText('flow-subtitle', subtitle, 'f11b85b6f3ae996da89c9c76db0b436fe091adb3', await V('1:41')); sec.appendChild(s); s.x = FLOW.PAD; s.y = 136; }
  return sec;
};
const flowStepX = col => FLOW.PAD + col * (FLOW_PAIR_W + FLOW.COL_GAP);
// y ряда: если в ряду уже есть шаг, берём его y; иначе ниже самого низкого узла предыдущих рядов.
const flowRowY = (flow, row) => {
  const same = flow.children.find(n => n.name.startsWith('pair-label ') && n.name.endsWith(' r' + row));
  if (same) return same.y + FLOW.LABEL;
  if (row === 0) return FLOW.TOP;
  let b = 0; for (const n of flow.children) { const m = n.name.match(/ r(\d+)$/); if (m && +m[1] < row) b = Math.max(b, n.y + n.height); }
  return b + FLOW.ROW_GAP;
};
// mkFlowRow(flow, row, 'A · Вход в раздел'): заголовок ряда (Heading/H3) над шагами ряда. Вызывай перед первым mkStep ряда.
const mkFlowRow = async (flow, row, title) => {
  const y = flowRowY(flow, row);
  const t = await mkText('row-title r' + row, title, 'd69f13725166d9362ee4a135bbcf9fc678cf7082'); flow.appendChild(t);
  t.x = FLOW.PAD; t.y = y - FLOW.LABEL - 56; return t;
};
// mkScreen(flow, title, { back, tab, tabs, action }): пустой кадр 390×844 surface/page с Header и (tab 0..3) TabBar; content FILL, padding 16, gap 16.
// tabs по умолчанию: Главная, Поиск, Чаты, Профиль. Возвращает { screen, content }. Кадр временно ставится в секцию, mkStep его разместит.
const mkScreen = async (flow, title, { back = true, tab = null, tabs = null, action = null } = {}) => {
  const sc = figma.createAutoLayout('VERTICAL'); sc.name = title; flow.appendChild(sc);
  sc.resize(FLOW.W, FLOW.H); sc.primaryAxisSizingMode = 'FIXED'; sc.counterAxisSizingMode = 'FIXED'; sc.clipsContent = true;
  bindFill(sc, await V('1:47'));
  if (title !== null) await mkHeader(sc, title, { back: tab !== null ? false : back, actionIconId: action });
  const c = figma.createAutoLayout('VERTICAL'); c.name = 'content'; c.fills = []; sc.appendChild(c);
  c.layoutSizingHorizontal = 'FILL'; c.layoutSizingVertical = 'FILL'; c.clipsContent = true;
  for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing']) bindNum(c, f, await V('1:70'));
  if (tab !== null) await mkTabBar(sc, tab, tabs || [{ label: 'Главная', iconId: '1:153' }, { label: 'Поиск', iconId: '1:114' }, { label: 'Чаты', iconId: '1:150' }, { label: 'Профиль', iconId: '1:156' }]);
  return { screen: sc, content: c };
};
// mkStep(flow, lightScreen, { code, name, note, col, row }): ставит Light-кадр справа, его Dark-клон слева, подписи над кадрами, заметку под парой.
const mkStep = async (flow, light, { code, name, note, col, row = 0 }) => {
  const theme = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:1:39');
  const x = flowStepX(col), y = flowRowY(flow, row), tag = ' ' + code + ' r' + row;
  if (light.parent !== flow) flow.appendChild(light);
  light.name = code + ' · ' + name + ' · Light';
  const dark = light.clone(); flow.appendChild(dark); dark.name = code + ' · ' + name + ' · Dark';
  dark.setExplicitVariableModeForCollection(theme, '1:2');
  dark.x = x; dark.y = y; light.x = x + FLOW.W + FLOW.PAIR_GAP; light.y = y;
  const lbl = async (fr, s) => { const t = await mkText('frame-label' + tag, code + ' · ' + name + ' · ' + s, 'b9d13252941f9b32b2e283de3f3229d3fe75929f', await V('1:41')); flow.appendChild(t); t.x = fr.x; t.y = y - 28; return t; };
  const l1 = await lbl(dark, 'тёмная'), l2 = await lbl(light, 'светлая');
  // невидимая метка ряда: по ней flowRowY находит y ряда и mkArrow границы шага
  const pl = figma.createFrame(); pl.name = 'pair-label' + tag; pl.fills = []; flow.appendChild(pl); pl.resize(FLOW_PAIR_W, FLOW.LABEL); pl.x = x; pl.y = y - FLOW.LABEL; pl.locked = true;
  const h = Math.max(light.height, dark.height);
  const nb = figma.createAutoLayout('HORIZONTAL'); nb.name = 'note' + tag; flow.appendChild(nb);
  nb.resize(FLOW_PAIR_W, 56); nb.primaryAxisSizingMode = 'FIXED'; nb.counterAxisSizingMode = 'AUTO';
  bindFill(nb, await V('1:55')); bindStroke(nb, await V('1:52'), 1); await flowRadius(nb, '1:77');
  for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) bindNum(nb, f, await V('1:70'));
  bindNum(nb, 'itemSpacing', await V('1:69'));
  const ic = (await figma.getNodeByIdAsync('24:659')).createInstance(); nb.appendChild(ic);
  for (const g of ic.findAll(n => n.type === 'VECTOR' || n.name === 'glyph')) { if (g.strokes && g.strokes.length) g.strokes = [figma.variables.setBoundVariableForPaint(g.strokes[0], 'color', await V('1:45'))]; }
  const tx = await mkText('note-text', note, 'f11b85b6f3ae996da89c9c76db0b436fe091adb3'); nb.appendChild(tx);
  tx.textAutoResize = 'HEIGHT'; tx.layoutSizingHorizontal = 'FILL';
  nb.x = x; nb.y = y + h + FLOW.NOTE_GAP;
  return { dark, light, note: nb, labels: [l1, l2] };
};
// Границы шага по коду: { x, y (верх кадра), r (правый край), b (низ заметки), h (низ кадра), cx }.
const flowStep = (flow, code) => {
  const pl = flow.children.find(n => n.name.startsWith('pair-label ' + code + ' r'));
  const nb = flow.children.find(n => n.name.startsWith('note ' + code + ' r'));
  if (!pl || !nb) throw new Error('FLOW: нет шага ' + code);
  const y = pl.y + FLOW.LABEL;
  return { x: pl.x, y, r: pl.x + FLOW_PAIR_W, h: nb.y - FLOW.NOTE_GAP, b: nb.y + nb.height, cx: pl.x + FLOW_PAIR_W / 2, row: +pl.name.match(/ r(\d+)$/)[1] };
};
// mkArrow(flow, from, to, label, { dy }): стрелка между шагами.
// Один ряд, вперёд: горизонталь от правого края светлого кадра к левому краю тёмного (dy сдвигает по высоте, по умолчанию середина кадра).
// Другой ряд: колено вниз от заметки к подписи шага (вниз, вбок, вниз). Назад в том же ряду: дуга под заметками.
const mkArrow = async (flow, from, to, label, { dy = null } = {}) => {
  const a = flowStep(flow, from), b = flowStep(flow, to);
  let pts;
  if (a.row === b.row && b.x > a.x) { const y = a.y + (dy ?? FLOW.H / 2); pts = [[a.r + 16, y], [b.x - 16, y]]; }
  else if (a.row === b.row) { const yb = Math.max(a.b, b.b) + 40; pts = [[a.cx - 120, a.b + 12], [a.cx - 120, yb], [b.cx + 120, yb], [b.cx + 120, b.b + 12]]; }   // назад: U-петля в своём канале, сдвинута от центра, чтобы не сливаться со стрелкой вниз
  else { const ym = a.b + 150; pts = [[a.cx, a.b + 12], [a.cx, ym], [b.cx, ym], [b.cx, b.y - FLOW.LABEL - 12]]; if (Math.abs(a.cx - b.cx) < 1) pts = [pts[0], pts[3]]; }
  const minX = Math.min(...pts.map(p => p[0])), minY = Math.min(...pts.map(p => p[1]));
  const v = figma.createVector(); v.name = 'arrow ' + from + '→' + to; flow.appendChild(v);
  await v.setVectorNetworkAsync({
    vertices: pts.map((p, i) => ({ x: p[0] - minX, y: p[1] - minY, strokeCap: i === pts.length - 1 ? 'ARROW_LINES' : 'NONE', strokeJoin: 'ROUND' })),
    segments: pts.slice(1).map((_, i) => ({ start: i, end: i + 1 })), regions: [] });
  v.x = minX; v.y = minY; bindStroke(v, await V('1:52'), 4); v.strokeJoin = 'ROUND';
  if (label) {
    const pill = figma.createAutoLayout('HORIZONTAL'); pill.name = 'arrow-label ' + from + '→' + to; flow.appendChild(pill);
    bindFill(pill, await V('1:48')); bindStroke(pill, await V('1:52'), 1); await flowRadius(pill, '1:76');
    for (const f of ['paddingLeft','paddingRight']) bindNum(pill, f, await V('1:69'));
    for (const f of ['paddingTop','paddingBottom']) bindNum(pill, f, await V('1:67'));
    pill.appendChild(await mkText('label', label, 'b9d13252941f9b32b2e283de3f3229d3fe75929f', await V('1:45')));
    const seg = pts.length === 2 ? [pts[0], pts[1]] : [pts[1], pts[2]];   // подпись на горизонтальном участке
    const mx = (seg[0][0] + seg[1][0]) / 2, my = (seg[0][1] + seg[1][1]) / 2;
    if (seg[0][1] === seg[1][1]) { pill.x = mx - pill.width / 2; pill.y = (a.row === b.row && b.x <= a.x) ? my + 14 : my - pill.height - 14; }   // над линией (у стрелки «назад» под ней)
    else { pill.x = mx + 14; pill.y = my - pill.height / 2; }                                          // справа от вертикали
  }
  return v;
};
// fitFlow(flow): размер секции по содержимому + поля 120.
const fitFlow = flow => {
  let r = 0, b = 0; for (const n of flow.children) { r = Math.max(r, n.x + n.width); b = Math.max(b, n.y + n.height); }
  flow.resizeWithoutConstraints(r + FLOW.PAD, b + FLOW.PAD);
};
