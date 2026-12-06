// audit v3.1.0 — paste AFTER prelude.js; set ROOT to the frame/board to check. Read-only.
const ROOT = await figma.getNodeByIdAsync('PUT_NODE_ID');
await loadDS();
const dsIds = new Set(Object.values(COMP)); const iconIds = new Set(Object.values(ICON));
const issues = { unboundColor: [], noTextStyle: [], foreignFont: [], foreignComponent: [], detachedLook: [] };
const add = (k, n, why = '') => { if (issues[k].length < 15) issues[k].push(n.id + ' ' + n.name + (why ? ' · ' + why : '')); issues[k].n = (issues[k].n || 0) + 1; };
const walk = async n => {
  if (n.type === 'INSTANCE') {                 // check the instance itself, do not dive into DS internals
    const mc = await n.getMainComponentAsync();
    const owner = mc && (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc);
    if (!owner || !(dsIds.has(owner.id) || iconIds.has(owner.id))) add('foreignComponent', n, owner ? owner.name : 'missing main');
    return;
  }
  for (const key of ['fills', 'strokes']) {
    const arr = n[key]; if (!Array.isArray(arr)) continue;
    arr.forEach(p => { if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color)) add('unboundColor', n, key); });
  }
  if (n.type === 'TEXT') {
    if (!n.textStyleId || n.textStyleId === figma.mixed) add('noTextStyle', n, n.characters.slice(0, 20));
    for (const f of n.getRangeAllFontNames(0, n.characters.length)) if (!['Rubik', 'Nunito'].includes(f.family)) add('foreignFont', n, f.family);
  }
  if (n.type === 'FRAME' && n.children && n.children.length > 2 && /card|карточ|button|кнопк/i.test(n.name)) add('detachedLook', n, 'hand-made card/button? use mk()');
  if ('children' in n) for (const c of n.children) await walk(c);
};
await walk(ROOT);
return Object.fromEntries(Object.entries(issues).map(([k, v]) => [k, { count: v.n || 0, examples: v }]));
