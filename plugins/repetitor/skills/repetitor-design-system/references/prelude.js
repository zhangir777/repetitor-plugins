// Пролог для каждого вызова use_figma (v1.12.0). Вставь целиком в начало кода: состояние между вызовами не сохраняется.
// Дальше: mkHeader, mkTabBar, mkText и рецепты в snippets.md. Коллекция Theme НЕ узел: getVariableCollectionByIdAsync('VariableCollectionId:1:39'), не getNodeByIdAsync.
const V = id => figma.variables.getVariableByIdAsync(id.startsWith('VariableID:') ? id : 'VariableID:' + id);
const bindFill = (n, v) => { n.fills = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; };
const bindStroke = (n, v, w = 1) => { n.strokes = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; n.strokeWeight = w; };
const bindNum = (n, field, v) => n.setBoundVariable(field, v);
const style = (t, hash) => t.setTextStyleIdAsync(hash.startsWith('S:') ? hash : 'S:' + hash + ',');
const propKey = (inst, name) => Object.keys(inst.componentProperties).find(k => k.startsWith(name + '#'));
const setProp = (inst, name, val) => inst.setProperties({ [propKey(inst, name)]: val });
await figma.loadFontAsync({family:'Inter', style:'Regular'});
await figma.loadFontAsync({family:'Inter', style:'Semi Bold'});
await figma.loadFontAsync({family:'Inter', style:'Bold'});
const mkSpring = parent => { const s = figma.createAutoLayout(); s.name = 'spring'; s.fills = []; parent.appendChild(s); s.layoutSizingVertical = 'FILL'; s.layoutSizingHorizontal = 'FILL'; return s; };
// Панель-контейнер. rows = true: внутри ListRow (padding и gap space/0), иначе padding space/16 и gap space/8. Обводка добавляет 2 px к высоте.
const mkPanel = async (parent, { rows = false } = {}) => {
  const c = figma.createAutoLayout('VERTICAL'); c.name = 'panel';
  bindFill(c, await V('1:48')); bindStroke(c, await V('1:50'));
  for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(c, f, await V('1:78'));
  const pad = await V(rows ? '18:2' : '1:70'), gap = await V(rows ? '18:2' : '1:68');
  for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) bindNum(c, f, pad);
  bindNum(c, 'itemSpacing', gap);
  parent.appendChild(c); c.layoutSizingHorizontal = 'FILL'; return c;
};
// ListRow одной строкой. o: { title, subtitle, value, avatar:'АБ', lead:'50:40', tag:'Закрыт', tagV:'3:140', chevron, sw:true|'on' }
const mkRow = async (parent, o = {}) => {
  const r = (await figma.getNodeByIdAsync('14:23')).createInstance(); parent.appendChild(r); r.layoutSizingHorizontal = 'FILL';
  const p = { 'Show avatar#14:3': !!o.avatar, 'Show lead#50:0': !!o.lead, 'Show subtitle#14:4': o.subtitle != null, 'Show value#14:5': o.value != null,
              'Show tag#18:0': !!o.tag, 'Show chevron#18:1': !!o.chevron, 'Show switch#18:2': !!o.sw, 'Title#14:0': o.title };
  if (o.subtitle != null) p['Subtitle#14:1'] = o.subtitle;
  if (o.value != null) p['Value#14:2'] = o.value;
  if (o.lead) p['Lead icon#50:1'] = o.lead;
  if (o.sw === 'on') p['Switch#18:3'] = '18:35';
  r.setProperties(p);
  if (o.avatar) r.findOne(n => n.name === 'initials').characters = o.avatar;
  if (o.tag) { const t = r.findOne(n => n.name === 'tag'); t.swapComponent(await figma.getNodeByIdAsync(o.tagV || '3:138')); t.findOne(n => n.name === 'label').characters = o.tag; }
  return r;
};
const setProgress = (inst, share) => { inst.paddingRight = inst.width * (1 - share); };
