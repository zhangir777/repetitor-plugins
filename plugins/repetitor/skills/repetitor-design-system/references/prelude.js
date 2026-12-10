// prelude v3.3.28 — «Пластилин 2.0». Paste at the top of EVERY use_figma call.
// File: «Репетитор рядом» udpcHLKVTTYt66l2tiW2AU, shared copy ymCGzNIv2iPPZLbW5AxVhi or your own Duplicate (same IDs). Fonts: Rubik (headings) + Nunito (text). No Inter.

// ---- Colour variables (collection 229:8056, modes Light 229:8 / Dark 229:9) ----
const COLORS_COLLECTION = 'VariableCollectionId:229:8056', MODE_LIGHT = '229:8', MODE_DARK = '229:9';
const C = {
  bg:'229:8057', surface:'229:8058', surface2:'229:8059', text:'229:8060', muted:'229:8061', line:'229:8062',
  accent:'229:8063', onA:'229:8064', accent2:'229:8065', accent3:'229:8066', accent4:'229:8067', accent5:'229:8068',
  onT:'229:8069', shadow:'229:8070', success:'229:8071', danger:'229:8072', skel:'229:8073', scrim:'229:8074',
  chipOn:'232:774', chipOnTx:'232:775', chipOff:'232:776', chipOffTx:'232:777', pill:'232:778', pillTx:'232:779',
  bubIn:'232:780', aiBg:'232:781', lessonBg:'232:782', lessonTx:'232:783', segBg:'241:818', segOn:'241:819', segOnTx:'241:820',
};
// ---- Size variables (collection 293:1900) ----
const SP = {2:'293:1915',4:'293:1916',6:'293:1917',7:'293:1918',8:'293:1919',10:'293:1920',12:'293:1921',13:'293:1922',
  14:'293:1923',16:'293:1924',18:'293:1925',20:'293:1926',26:'293:1927',30:'293:1928',34:'293:1929'};
const R = {2:'293:1901',4:'293:1902',6:'293:1903',12:'293:1904',16:'293:1905',20:'293:1906',22:'293:1907',24:'293:1908',
  26:'293:1909',28:'293:1910',32:'293:1911',36:'293:1912',56:'293:1913',full:'293:1914'};
// ---- Text styles (id = 'S:'+key+',') ----
const S = {
  Display:'601a18d5c7fba4a5857787b5c5c922d4146d65a5', H1:'cbb6fe7a86cb4a2ac3a2640f12edc1f8674727dc',
  H2:'e09faed3b5c8a8c12490f4ecb7e8c56030385ac7', H3:'3a6c3eae83a78addab144f59191a38c74fddb590',
  H4:'7218d394426ce0caf7b86857ebfead2c321464cb', H5:'3868206fb0fc3fb4b38530802c02f36ae24595ab',
  H6:'82e0f8e8836f4560404ea93f68efaaeb0c4c865b', NumXL:'ea356dd8453e6c18a0a292af119cd25ce754d66f',
  NumL:'fc5154823a89f95aecfeb6445bbef54faf57fd96', BodyL:'5af5fa059e74ca911af864e2149e884b443e63f5',
  Paragraph:'2f6f3b047480fb569f14aeae2e3ec7d4938b8e73', BodyM:'79afa4b032a0768f3ef3fa93aecf3cadf9d0408e',
  BodyS:'663dc3bcb6a2a527874da98df4d86b6059378d72', Caption:'bc15a28baf37261fb0108654cc894828884b97c9',
  CaptionS:'eb2950be9dcefc4ba618a2d5ab53b2c26cabfa0e', LabelXL:'f620ea2d8a875bd99219a2b58bda48d356ba5665',
  LabelL:'6b3f3102da1b45b92b4efdf7afa7bb5a4792622b', LabelM:'bdcf5ddfaf9421d49b6f4c50247082051bcab445',
  LabelS:'b6b5345fa567a6f18aac4b2f7d47bd1599ce3aa3', LabelXS:'bf1dfe8e20e0a5ee4af286eab9b8dcc6b2f32ab2',
  Label2XS:'50165370dd729e0ab0bb820c1584b2b655ab2809', Badge:'242cbc3827330b295a03f133ded180aaa85c351d',
  ChipL:'f0105dbd533ae2290e1cbaa74d9a6543ac57c69a', Chip:'ca8237bce51b49b878ceb67fedbe0eb88b6039a4',
  Overline:'3fa5f8313d40baa48369a50ffa78b49843e4e2e5',
};
let SHADOW_CARD = 'S:f63b933cba5335362302135805b8ad8d26490101,';
// In a duplicated file (Figma "Duplicate") style ids change: re-resolve S and SHADOW_CARD by style name.
{ const n2k = s => s.replace('Heading/','').replace('Body/Paragraph','Paragraph').replace('Number/','Num').replace('/','');
  for (const st of await figma.getLocalTextStylesAsync()) { const k = n2k(st.name); if (k in S) S[k] = st.id.slice(2, -1); }
  const sh = (await figma.getLocalEffectStylesAsync()).find(s => s.name === 'Shadow/Card'); if (sh) SHADOW_CARD = sh.id; }
// ---- Components (name -> node id). Props: see keys.md ----
const COMP = {
  'Tab bar':'264:101','Status bar':'264:107','Header':'268:226','Button':'265:14','Icon button':'265:57',
  'Input':'266:43','OTP cell':'266:81','Chip':'266:110','Segmented':'266:155','Switch':'266:197','Radio':'266:222','Range slider':'266:241',
  'Tutor card':'270:18','Next lesson':'270:59','Feature tile':'270:96','Section header':'270:124','Results bar':'270:146',
  'Avatar':'270:187','Stat card':'270:217','Review card':'270:243','Booking tutor':'270:274','Order summary':'270:311',
  'Payment option':'270:358','Booking details':'270:403','Bottom bar':'270:433',
  'Day cell':'272:246','Time chip':'272:277','Month switcher':'272:301','Lesson card':'273:280','Mini stat':'273:319',
  'Chat row':'273:23','AI chat card':'273:60','AI intro card':'273:85','Message':'273:112','File message':'273:139',
  'Date divider':'273:163','Typing':'273:183','Composer':'273:212',
  'Profile row':'274:237','Balance card':'274:262','Progress card':'274:287','Menu row':'274:319','Tutor hero':'274:364','Secure note':'274:397',
  'Skeleton':'277:240','Empty state':'277:281','Error banner':'277:322','Filter sheet':'277:382','Scrim':'277:436','Page dots':'277:455','Onboarding art':'277:489',
  'Text field':'338:80','Password field':'338:160','Link':'340:116','Checkbox':'340:142','Or divider':'340:170','Resend code':'340:198',
  'Password strength':'340:241','Rating':'340:309','Toast':'342:122','Dialog':'342:185','Notification row':'342:238', 'Heading':'435:12', 'Note':'435:13', 'Arrow':'436:3',
};
const ICON = {
  Home:'1:153',User:'1:156',Bell:'1:159',Message:'1:150',Book:'50:40',Star:'129:2',Heart:'24:638',Flame:'50:34',Calendar:'1:141',
  Mic:'76:111',Globe:'50:56',Search:'1:114',Filter:'24:603',Plus:'1:111',More:'24:606',Settings:'50:66',Phone:'38:4',Lock:'24:618',
  ArrowLeft:'1:129',ArrowRight:'1:126',ArrowUpRight:'24:635',ChevronRight:'1:132',ChevronDown:'1:135',Card:'24:647',Wallet:'24:653',Info:'24:659',
  Mail:'335:39',Alert:'335:41',CheckCircle:'38:10',Key:'164:3764',Shield:'158:27',Eye:'1:123',EyeOff:'158:81',Check:'1:117',Close:'1:120',Rotate:'158:62',Timer:'164:3750',
};
const DS_PAGES = ['435:2','1:98','264:2','265:2','266:2','270:2','272:230','273:2','274:230','277:230'];

// ---- Fonts: load BEFORE any text work, cloning or mode switch ----
await Promise.all([['Rubik','Bold'],['Nunito','Regular'],['Nunito','SemiBold'],['Nunito','ExtraBold']]
  .map(([family, style]) => figma.loadFontAsync({ family, style })));

// ---- Helpers ----
const V = id => figma.variables.getVariableByIdAsync('VariableID:' + (C[id] || id));
// Fallback color = the value the variable resolves to ON THIS NODE (its mode), never black:
// an instance inside a Dark frame can render the raw fallback (black Tutor card bug, v3.3.6).
const paint = async (color, opacity = 1, node) => {
  const v = await V(color);
  let c; try { c = node ? v.resolveForConsumer(node).value : null; } catch (e) {}
  if (!c || !('r' in c)) c = Object.values(v.valuesByMode)[0];
  const rgb = c && 'r' in c ? { r:c.r, g:c.g, b:c.b } : { r:0.5, g:0.5, b:0.5 };
  return figma.variables.setBoundVariableForPaint({ type:'SOLID', color:rgb, opacity }, 'color', v);
};
const fill = async (n, color, opacity = 1) => { n.fills = [await paint(color, opacity, n)]; };
const TINTS = ['accent3', 'accent4', 'accent5', 'accent2'];                     // pink, mint, sky, yellow
const tint = (n, i) => fill(n, TINTS[i % TINTS.length]);                      // cards in a list: tint(card, index)
const stroke = async (n, color, w = 1) => { n.strokes = [await paint(color, 1, n)]; n.strokeWeight = w; };
const sp = async (n, field, px) => n.setBoundVariable(field, await V(SP[px]));           // itemSpacing, paddingLeft...
const pad = async (n, t, r = t, b = t, l = r) => { await sp(n,'paddingTop',t); await sp(n,'paddingRight',r); await sp(n,'paddingBottom',b); await sp(n,'paddingLeft',l); };
const rad = async (n, px) => { const v = await V(R[px]); for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) n.setBoundVariable(f, v); };
const style = (t, name) => t.setTextStyleIdAsync('S:' + S[name] + ',');
async function txt(parent, chars, styleName = 'BodyM', color = 'text', width) {
  const t = figma.createText(); await style(t, styleName); t.characters = String(chars); await fill(t, color);
  if (parent) parent.appendChild(t);
  if (width === 'FILL') { t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL'; }
  else if (width) { t.resize(width, t.height); t.textAutoResize = 'HEIGHT'; }
  return t;
}
async function al(name, dir = 'VERTICAL', parent, gap) {   // transparent auto-layout frame, hugs content
  const f = figma.createAutoLayout ? figma.createAutoLayout() : figma.createFrame();
  f.layoutMode = dir; f.name = name; f.fills = []; f.clipsContent = false; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO';
  if (parent) parent.appendChild(f);
  if (gap !== undefined) { if (SP[gap]) await sp(f, 'itemSpacing', gap); else f.itemSpacing = gap; }
  return f;
}
let _dsLoaded = false;
async function loadDS() { if (_dsLoaded) return; for (const id of DS_PAGES) await (await figma.getNodeByIdAsync(id)).loadAsync(); _dsLoaded = true; }
const propKey = (inst, name) => Object.keys(inst.componentProperties).find(k => k === name || k.startsWith(name + '#'));
// mk('Button', {Вид:'Secondary', Текст:'Отмена'}, parent, 'FILL') -> instance. Icon props take ICON names.
async function mk(name, props = {}, parent, sizing) {
  await loadDS();
  const c = await figma.getNodeByIdAsync(COMP[name]); if (!c) throw new Error('No DS component ' + name);
  const inst = (c.type === 'COMPONENT_SET' ? c.defaultVariant : c).createInstance();
  if (parent) parent.appendChild(inst);
  const set = {};
  for (const [k, v] of Object.entries(props)) {
    const key = propKey(inst, k); if (!key) throw new Error(name + ': no prop ' + k);
    set[key] = (inst.componentProperties[key].type === 'INSTANCE_SWAP' && ICON[v]) ? ICON[v] : v;
  }
  try { if (Object.keys(set).length) inst.setProperties(set); }
  catch (e) { inst.remove(); throw new Error(name + ' ' + JSON.stringify(props) + ': ' + e.message +
    (c.type === 'COMPONENT_SET' ? ' | variants: ' + c.children.map(v => v.name).join(' ; ') : '')); }
  if (sizing === 'FILL' && parent && parent.layoutMode && parent.layoutMode !== 'NONE') inst.layoutSizingHorizontal = 'FILL';
  return inst;
}
// Change a text layer that has no component property: retext(inst, 'Айгерим Касымова', 'Данияр С.')
async function retext(node, from, to) {
  const all = node.findAll(n => n.type === 'TEXT');
  const t = all.find(n => n.characters.startsWith(from)) || (all.length === 1 ? all[0] : null);  // single text: any default
  if (!t) throw new Error('retext: "' + from + '" not found in ' + node.name + ' | texts: ' + all.map(n => n.characters).join(' ; '));
  for (const f of t.getRangeAllFontNames(0, t.characters.length)) await figma.loadFontAsync(f);
  t.characters = to; return t;
}
async function icon(name, parent, size = 24) {
  await loadDS(); const i = (await figma.getNodeByIdAsync(ICON[name])).createInstance();
  i.resize(size, size); if (parent) parent.appendChild(i); return i;
}
// Mobile screen 390x844: deco blobs + Status bar + body (pad 8/20/20/20, gap 16) + Tab bar (tab=null -> no tab bar).
// deco = [[size, x, y, colour, opacity], ...]: defaults sit in the status-bar corner and the left padding (no text); move blobs to free corners if text lands on them; [] = none.
async function mkScreen(parent, { name = 'Screen', tab = 'Главная', deco = [[160,320,-100,'accent4',0.35],[90,-70,420,'accent3',0.3]] } = {}) {
  const s = figma.createFrame(); s.name = name; if (parent) parent.appendChild(s);
  s.layoutMode = 'VERTICAL'; s.resize(390, 844); s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'FIXED';
  s.clipsContent = true; s.cornerRadius = 0; await fill(s, 'bg');
  for (const [w, x, y, col, op] of deco) {
    const e = figma.createEllipse(); e.name = 'deco'; s.appendChild(e); e.layoutPositioning = 'ABSOLUTE';
    e.resize(w, w); e.x = x; e.y = y; await fill(e, col); e.opacity = op;   // layer opacity: paint opacity resets to 1 after a mode switch
  }
  await mk('Status bar', {}, s);
  const body = await al('body', 'VERTICAL', s, 16);
  body.layoutSizingHorizontal = 'FILL'; body.layoutSizingVertical = 'FILL'; await pad(body, 8, 20, 20, 20);
  if (tab) await mk('Tab bar', { 'Вкладка': tab }, s);
  return { screen: s, body };
}
const ids = [];                          // push created ids, return { ids } at the end
