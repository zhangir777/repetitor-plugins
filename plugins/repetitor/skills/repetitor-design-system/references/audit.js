// audit v3.3.33 — paste AFTER prelude.js; set ROOT to the frame/board to check. Read-only.
const ROOT = await figma.getNodeByIdAsync('PUT_NODE_ID');
await loadDS();
const dsIds = new Set(Object.values(COMP)); const iconIds = new Set(Object.values(ICON));
const PRODUCT = (() => { let p = ROOT; while (p && p.type !== 'PAGE') p = p.parent; return !!p && /^Продукт/.test(p.name); })();
const DOMAIN = /репетит|IELTS|урок|ученик|Zoom|(^|[^А-Яа-яЁё])ЕНТ([^А-Яа-яЁё]|$)/i;   // words of the original product; flagged only on «Продукт · …» pages
const issues = { textOnTint: [], sameTint: [], foreignText: [], opaqueTint: [], unboundColor: [], noTextStyle: [], foreignFont: [], foreignComponent: [], detachedLook: [], staleColor: [], overflow: [], decoUnderText: [], twoPrimary: [] };
const add = (k, n, why = '') => { if (issues[k].length < 15) issues[k].push(n.id + ' ' + n.name + (why ? ' · ' + why : '')); issues[k].n = (issues[k].n || 0) + 1; };
const VC = {}, dist = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b);
const stale = async n => {                     // stored colour != resolved value: renders wrong (black card in Dark). Fix: fill(n, colour) again
  if (n.type === 'SECTION' || !Array.isArray(n.fills)) return;
  for (const p of n.fills) if (p.type === 'SOLID' && p.boundVariables && p.boundVariables.color) {
    const id = p.boundVariables.color.id, v = VC[id] || (VC[id] = await figma.variables.getVariableByIdAsync(id));
    let r; try { r = v.resolveForConsumer(n).value; } catch (e) {}
    if (r && 'r' in r && dist(r, p.color) > 0.03) add('staleColor', n, 'refill: fill(n, colour)');
  }
};
const over = t => {                            // text runs past the screen's right edge (19 px margin) or body text under the Tab bar
  let s = t.parent; while (s && s.type !== 'PAGE' && !(s.width === 390 && s.height === 844)) s = s.parent;
  const ab = t.absoluteBoundingBox, sb = s && s.type !== 'PAGE' && s.absoluteBoundingBox;
  if (t.visible && ab && sb && ab.x + ab.width > sb.x + 390 - 19) add('overflow', t, t.characters.slice(0, 20));
  const tb = sb && s.children.find(c => c.name === 'Tab bar'), tab = tb && tb.absoluteBoundingBox;
  let inBody = false; for (let p = t.parent; p && p !== s; p = p.parent) if (p.name === 'body') inBody = true;
  if (t.visible && ab && inBody && ab.y + ab.height > (tab ? tab.y : sb.y + 844) + 1) add('overflow', t, 'under Tab bar/bottom: ' + t.characters.slice(0, 20));
};
const vid = x => { const p = Array.isArray(x.fills) && x.fills[0]; return p && p.boundVariables && p.boundVariables.color ? p.boundVariables.color.id.replace('VariableID:', '') : ''; };
const TINT = [C.accent2, C.accent3, C.accent4, C.accent5, C.pill];   // text/icon on a tint must be onT, on pill pillTx (pill stays light in Dark, muted/text vanish)
const walk = async n => {
  await stale(n);
  if (n.type === 'INSTANCE') {                 // check the instance itself, do not dive into DS internals
    const mc = await n.getMainComponentAsync();
    const owner = mc && (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc);
    if (!owner || !(dsIds.has(owner.id) || iconIds.has(owner.id))) add('foreignComponent', n, owner ? owner.name : 'missing main');
    if (owner && iconIds.has(owner.id)) {      // icon on a tint: its vectors must be onT too
      let a = n.parent; while (a && a.type !== 'PAGE' && !vid(a)) a = a.parent;
      const bad = v => [...(Array.isArray(v.strokes) ? v.strokes : []), ...(Array.isArray(v.fills) ? v.fills : [])].some(p => p.boundVariables && p.boundVariables.color && [C.muted, C.text].includes(p.boundVariables.color.id.replace('VariableID:', '')));
      if (a && TINT.includes(vid(a)) && n.findAll(bad).length) add('textOnTint', n, 'icon: recolour vectors to ' + (vid(a) === C.pill ? 'pillTx' : 'onT'));
    }
    const mf = (mc && mc.fills) || [], f = n.fills;   // tinted fill turned solid in the instance
    for (const t of n.findAllWithCriteria({ types: ['TEXT'] })) { over(t); if (PRODUCT && DOMAIN.test(t.characters)) add('foreignText', t, t.characters.slice(0, 20) + ' (retext)'); }
    if (Array.isArray(f) && f.some((p, k) => p.opacity > ((mf[k] && mf[k].opacity) ?? (/banner|toast/i.test(n.name) ? 0.5 : 1)) + 0.01)) add('opaqueTint', n, 'remove fill override');
    return;
  }
  if (n.type !== 'SECTION') for (const key of ['fills', 'strokes']) {   // section.js colours the SECTION itself
    const arr = n[key]; if (!Array.isArray(arr)) continue;
    arr.forEach(p => { if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color)) add('unboundColor', n, key); });
  }
  if (n.type === 'TEXT') {
    if (PRODUCT && DOMAIN.test(n.characters)) add('foreignText', n, n.characters.slice(0, 20));
    let a = n.parent; while (a && a.type !== 'PAGE' && !vid(a)) a = a.parent;
    if (a && TINT.includes(vid(a)) && [C.muted, C.text].includes(vid(n))) add('textOnTint', n, vid(a) === C.pill ? 'use pillTx' : 'use onT');
    if (!n.textStyleId || n.textStyleId === figma.mixed) add('noTextStyle', n, n.characters.slice(0, 20));
    for (const f of n.getRangeAllFontNames(0, n.characters.length)) if (!['Rubik', 'Nunito'].includes(f.family)) add('foreignFont', n, f.family);
    over(n);
  }
  if (n.type === 'FRAME' && n.width < 390 && n.children && n.children.length > 2 && /card|карточ|button|кнопк/i.test(n.name)) add('detachedLook', n, 'hand-made card/button? use mk()');
  if ('children' in n) {                       // cards in one list must alternate colours (tint(card, i))
    const cards = n.children.filter(c => c.type === 'INSTANCE' && /^(Tutor card|Feature tile)$/.test(c.name));
    const key = c => { const p = Array.isArray(c.fills) && c.fills[0]; return (p && p.boundVariables && p.boundVariables.color && p.boundVariables.color.id) || 'default'; };
    for (let i = 1; i < cards.length; i++) if (key(cards[i]) === key(cards[i - 1])) { add('sameTint', cards[i], 'same colour as previous card: tint(card, i)'); break; }
    for (const c of n.children) await walk(c);
  }
};
await walk(ROOT);
for (const s of ROOT.findAll(n => n.type === 'FRAME' && n.width === 390 && n.height === 844)) {   // deco blob behind a text that has no opaque card under it. Fix: move the blob (mkScreen deco) to a free corner
  const cs = s.children.filter(c => c.name === 'deco' && c.type === 'ELLIPSE' && c.visible); if (!cs.length) continue;
  for (const t of s.findAll(n => n.type === 'TEXT' && n.visible)) {
    let card = false; for (let p = t.parent; p && p !== s; p = p.parent) if (Array.isArray(p.fills) && p.fills.some(f => f.visible !== false && f.type === 'SOLID' && (f.opacity ?? 1) > 0.9) && p.opacity > 0.9) card = true;
    const a = t.absoluteBoundingBox; if (card || !a) continue;
    for (const c of cs) { const b = c.absoluteBoundingBox, r = b.width / 2, cx = b.x + r, cy = b.y + r;
      const dx = Math.max(a.x - cx, 0, cx - a.x - a.width), dy = Math.max(a.y - cy, 0, cy - a.y - a.height);
      if (dx * dx + dy * dy < r * r) { add('decoUnderText', t, s.name + ': move deco blob'); break; } }
  }
}
for (const s of ROOT.findAll(n => n.type === 'FRAME' && n.width === 390 && n.height === 844)) {   // more than one active Primary Button. Under a Scrim only buttons above it count (dialog / sheet)
  const sc = s.children.findIndex(c => c.type === 'INSTANCE' && c.visible && /^Scrim/.test(c.name)); let k = 0;
  for (const b of s.findAll(n => n.type === 'INSTANCE' && n.visible)) {
    const mc = await b.getMainComponentAsync(); if (!mc || !mc.parent || mc.parent.id !== COMP['Button'] || !/Вид=Primary/.test(mc.name)) continue;
    let top = b; while (top.parent !== s) top = top.parent; if (sc < 0 || s.children.indexOf(top) > sc) k++;
  }
  if (k > 1) add('twoPrimary', s, k + ' Primary: keep one, others Secondary / Ghost');
}
return Object.fromEntries(Object.entries(issues).map(([k, v]) => [k, { count: v.n || 0, examples: v }]));
