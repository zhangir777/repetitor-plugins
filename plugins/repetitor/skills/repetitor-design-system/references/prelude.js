// Пролог для каждого вызова use_figma (v2.0.0). Вставь целиком в начало кода: состояние между вызовами не сохраняется.
// Здесь всё нужное для сборки экрана: mkText, mkParagraph, mkHeader, mkTabBar, mkPanel, mkRow, mkRows, mkWrap, mkIconButton, mkDish, TAG, mkSpring, mkExt (+ карта EXT: компоненты страницы Extended). Остальные рецепты в snippets.md. Коллекция Theme НЕ узел: getVariableCollectionByIdAsync('VariableCollectionId:1:39'), не getNodeByIdAsync.
const V = id => figma.variables.getVariableByIdAsync(id.startsWith('VariableID:') ? id : 'VariableID:' + id);
const bindFill = (n, v) => { n.fills = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; };
const bindStroke = (n, v, w = 1) => { n.strokes = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; n.strokeWeight = w; };
const bindNum = (n, field, v) => n.setBoundVariable(field, v);
const style = (t, hash) => t.setTextStyleIdAsync(hash.startsWith('S:') ? hash : 'S:' + hash + ',');
const propKey = (inst, name) => Object.keys(inst.componentProperties).find(k => k === name || k.startsWith(name + '#'));
const setProp = (inst, name, val) => inst.setProperties({ [propKey(inst, name)]: val });
// Пластилин 2.0: Rubik (заголовки) + Nunito (текст). Inter оставлен для старых узлов без стиля.
for (const f of [['Rubik','Bold'],['Nunito','Regular'],['Nunito','SemiBold'],['Nunito','Bold'],['Nunito','ExtraBold'],['Inter','Regular'],['Inter','Semi Bold'],['Inter','Bold']])
  await figma.loadFontAsync({family:f[0], style:f[1]});
// mkText(name, chars, textStyleId, colorVar?): текст со стилем и цветом (по умолчанию text/primary)
const mkText = async (name, chars, hash, colorVar) => {   // colorVar: переменная цвета, например await V('1:41') для text/secondary (по умолчанию text/primary)
  const t = figma.createText(); t.name = name; t.characters = chars;
  await style(t, hash); bindFill(t, colorVar || await V('1:40')); return t;
};
// TAG: ID вариантов Tag для ListRow (tagV) и swapComponent: TAG.Primary, TAG.Success, TAG.Warning, TAG.Error, TAG.Neutral. Других ID нет, не угадывай по соседним.
const TAG = { Neutral: '3:138', Primary: '3:140', Success: '3:142', Warning: '3:144', Error: '3:146' };
// mkIconButton(parent, { icon: ID компонента-иконки, label, tone }): круглая кнопка 56 с иконкой и подписью Caption под ней (звонок, плеер, быстрые действия).
// tone: 'default' (surface/muted, иконка text/primary) | 'accent' (accent/default, иконка text/on-accent) | 'danger' (status/error-bg, рамка и иконка status/error: завершить, удалить). Касание 56 ≥ 44.
const mkIconButton = async (parent, { icon, label, tone = 'default', size = 56 } = {}) => {
  const col = figma.createAutoLayout('VERTICAL'); col.name = 'icon-button'; col.fills = []; col.counterAxisAlignItems = 'CENTER';
  bindNum(col, 'itemSpacing', await V('1:67')); parent.appendChild(col);
  const c = figma.createAutoLayout('HORIZONTAL'); c.name = 'circle'; c.resize(size, size);
  c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'FIXED'; c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
  bindFill(c, await V(tone === 'accent' ? '1:52' : tone === 'danger' ? '1:60' : '1:49'));
  if (tone === 'danger') bindStroke(c, await V('1:59'));
  for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(c, f, await V('1:79'));
  col.appendChild(c);
  const ic = (await figma.getNodeByIdAsync(icon)).createInstance(); c.appendChild(ic);
  if (tone !== 'default') { const g = ic.children[0]; g.strokes = [figma.variables.setBoundVariableForPaint(g.strokes[0], 'color', await V(tone === 'accent' ? '1:43' : '1:59'))]; }
  if (label) col.appendChild(await mkText('label', label, '1084f84be16124808abaf3281bd8102cd8518cd7', await V(tone === 'danger' ? '1:59' : '1:41')));
  return col;
};
// mkDish(parent, { title, desc, price, btn }): карточка блюда или товара: панель-строка, фото-заглушка 88, название, описание, цена и Button Secondary M. Возвращает панель.
const mkDish = async (parent, { title, desc, price, btn = 'Добавить' } = {}) => {
  const p = await mkPanel(parent, { dir: 'HORIZONTAL' });
  const ph = figma.createAutoLayout('VERTICAL'); ph.name = 'photo'; ph.resize(88, 88); ph.primaryAxisSizingMode = 'FIXED'; ph.counterAxisSizingMode = 'FIXED';
  ph.primaryAxisAlignItems = 'CENTER'; ph.counterAxisAlignItems = 'CENTER'; bindFill(ph, await V('1:49'));
  for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(ph, f, await V('1:77'));
  p.appendChild(ph); ph.appendChild((await figma.getNodeByIdAsync('30:920')).createInstance());
  const col = figma.createAutoLayout('VERTICAL'); col.name = 'info'; col.fills = []; bindNum(col, 'itemSpacing', await V('1:67'));
  p.appendChild(col); col.layoutSizingHorizontal = 'FILL';
  col.appendChild(await mkText('title', title, 'b9d13252941f9b32b2e283de3f3229d3fe75929f'));
  if (desc) { const d = await mkText('desc', desc, '1084f84be16124808abaf3281bd8102cd8518cd7', await V('1:41')); col.appendChild(d); d.textAutoResize = 'HEIGHT'; d.layoutSizingHorizontal = 'FILL'; }
  const row = figma.createAutoLayout('HORIZONTAL'); row.name = 'buy'; row.fills = []; row.counterAxisAlignItems = 'CENTER'; row.primaryAxisAlignItems = 'SPACE_BETWEEN';
  col.appendChild(row); row.layoutSizingHorizontal = 'FILL';
  row.appendChild(await mkText('price', price, 'b9d13252941f9b32b2e283de3f3229d3fe75929f'));
  const b = (await figma.getNodeByIdAsync('2:137')).children.find(c => c.name === 'Variant=Secondary, State=Default, Size=M').createInstance(); row.appendChild(b); setProp(b, 'Label', btn);
  return p;
};
// mkTabBar(parent, active 0..3, [{label, iconId} x4]): нижняя навигация с подписями и иконками под продукт
const mkTabBar = async (parent, active /* 0..3 */, tabs /* [{label, iconId}] x4 */) => {
  const set = await figma.getNodeByIdAsync('4:91');
  const names = ['Home', 'Search', 'Messages', 'Profile'];   // служебные имена = вкладки 1..4
  const inst = set.children.find(c => c.name === 'Active=' + names[active]).createInstance();
  parent.appendChild(inst); inst.layoutSizingHorizontal = 'FILL';
  for (let i = 0; i < 4; i++) {
    const tab = inst.findOne(n => n.name === 'tab-' + names[i]);
    tab.findOne(n => n.name === 'label').characters = tabs[i].label;
    tab.findOne(n => n.name === 'icon').swapComponent(await figma.getNodeByIdAsync(tabs[i].iconId));
  }
  return inst;
};
// mkHeader(parent, title, { back, actionIconId }): шапка; действие включено по умолчанию, поэтому выключается явно
const mkHeader = async (parent, title, { back = true, actionIconId = null } = {}) => {
  const h = (await figma.getNodeByIdAsync('4:17')).createInstance(); parent.appendChild(h); h.layoutSizingHorizontal = 'FILL';
  setProp(h, 'Title', title); setProp(h, 'Show back', back); setProp(h, 'Show action', !!actionIconId);   // действие включено по умолчанию: выключай явно
  if (actionIconId) h.findOne(n => n.name === 'icon-action').swapComponent(await figma.getNodeByIdAsync(actionIconId));
  return h;
};
// mkParagraph(parent, chars, { hash, color }): абзац длинного текста (по умолчанию Body/M, text/primary), переносится по ширине FILL
const mkParagraph = async (parent, chars, { hash = 'f11b85b6f3ae996da89c9c76db0b436fe091adb3', color } = {}) => {
  const t = await mkText('paragraph', chars, hash, color); parent.appendChild(t); t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL'; return t;
};
const mkSpring = parent => { const s = figma.createAutoLayout(); s.name = 'spring'; s.fills = []; parent.appendChild(s); s.layoutSizingVertical = 'FILL'; s.layoutSizingHorizontal = 'FILL'; return s; };
// Панель-контейнер. rows = true: внутри ListRow (padding и gap space/0), иначе padding space/16 и gap space/8 (gap: '1:67' даёт space/4 для плитки статистики). Обводка добавляет 2 px к высоте.
const mkPanel = async (parent, { rows = false, gap: gapId, dir = 'VERTICAL' } = {}) => {   // dir: 'HORIZONTAL' для карточки с фото слева (НЕ меняй layoutMode после создания: сбросятся layoutSizing)
  const c = figma.createAutoLayout(dir); c.name = 'panel';
  bindFill(c, await V('1:48')); bindStroke(c, await V('1:50'));
  for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(c, f, await V('1:78'));
  const pad = await V(rows ? '18:2' : '1:70'), gap = await V(gapId || (rows ? '18:2' : '1:68'));
  for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) bindNum(c, f, pad);
  bindNum(c, 'itemSpacing', gap);
  parent.appendChild(c); c.layoutSizingHorizontal = 'FILL'; return c;
};
// ListRow одной строкой. o: { title, subtitle, value, avatar:'АБ', lead:'50:40', tag:'Закрыт', tagV:'Primary' (имя из TAG или ID), chevron, sw:true|'on', valueTone:'success'|'error', subTone:'success'|'error' }. Tag и value вместе с длинным заголовком не помещаются: статус уноси в subtitle
const mkRow = async (parent, o = {}) => {
  const r = (await figma.getNodeByIdAsync('14:23')).createInstance(); parent.appendChild(r); r.layoutSizingHorizontal = 'FILL';
  const p = { 'Show avatar#14:3': !!o.avatar, 'Show lead#50:0': !!o.lead, 'Show subtitle#14:4': o.subtitle != null, 'Show value#14:5': o.value != null,
              'Show tag#18:0': !!o.tag, 'Show chevron#18:1': !!o.chevron, 'Show switch#18:2': !!o.sw, 'Title#14:0': o.title };
  if (o.subtitle != null) p['Subtitle#14:1'] = o.subtitle;
  if (o.value != null) p['Value#14:2'] = o.value;
  if (o.lead) p['Lead icon#50:1'] = o.lead;
  if (o.sw === 'on') p['Switch#18:3'] = '18:35';
  if (o.time != null || o.badge != null) { p['Show meta#156:0'] = true; p['Show badge#156:2'] = o.badge != null; if (o.time != null) p['Time#156:1'] = o.time; }
  r.setProperties(p);
  if (o.badge != null) { const bd = r.findOne(n => n.name === 'badge'); bd.setProperties({ [propKey(bd, 'Count')]: String(o.badge) }); }
  if (o.avatar) r.findOne(n => n.name === 'initials').characters = o.avatar;
  for (const [k, layer] of [['valueTone', 'value'], ['subTone', 'subtitle']]) if (o[k]) bindFill(r.findOne(n => n.name === layer), await V(o[k] === 'success' ? '24:599' : '1:46'));   // цвет суммы или процента: 'success' (text/success) | 'error' (text/error)
  if (o.tag) { const t = r.findOne(n => n.name === 'tag'); t.swapComponent(await figma.getNodeByIdAsync(TAG[o.tagV] || o.tagV || '3:138')); t.findOne(n => n.name === 'label').characters = o.tag; }
  return r;
};
// mkRows(parent, [o, ...]): панель из ListRow с Divider между строками (o как в mkRow). Высота = 56·N + (N-1) + 2. Возвращает панель (на FRAME нельзя навесить свои поля); строки: panel.children.filter(n => n.name === 'ListRow').
const mkRows = async (parent, list) => {
  const p = await mkPanel(parent, { rows: true }), div = await figma.getNodeByIdAsync('18:38');
  for (let i = 0; i < list.length; i++) { if (i) { const d = div.createInstance(); p.appendChild(d); d.layoutSizingHorizontal = 'FILL'; } await mkRow(p, list[i]); }
  return p;
};
// mkWrap(parent): ряд с переносом для Tag или Chip, gap space/8 по обеим осям (itemSpacing и counterAxisSpacing)
const mkWrap = async parent => {
  const w = figma.createAutoLayout('HORIZONTAL'); w.name = 'wrap'; w.fills = []; w.layoutWrap = 'WRAP';
  bindNum(w, 'itemSpacing', await V('1:68')); bindNum(w, 'counterAxisSpacing', await V('1:68'));
  parent.appendChild(w); w.layoutSizingHorizontal = 'FILL'; return w;
};
// ProgressBar (v1.26.0): доля 0..1 через layoutGrow слоёв fill и rest (padding больше не используется)
const setBar = (bar, pct) => { const p = Math.round(pct); bar.findOne(n => n.name === 'fill').layoutGrow = p; bar.findOne(n => n.name === 'rest').layoutGrow = 100 - p; };
const setProgress = (inst, share) => setBar(inst, share * 100);
// EXT: компоненты страницы Extended (187:2), см. keys.md «Расширенные компоненты». mkExt(parent, 'Имя', { v: 'Stars=3', props: { Title: 'x' }, texts: { digit: '4' }, fill: true }): экземпляр с вариантом (v = имя варианта целиком, для набора без v берётся первый), текстовыми свойствами (props) и текстом слоя по имени (texts).
const EXT = { RatingStars:'142:9144', Rating:'142:9145', StatTile:'142:9150', RadioRow:'142:9167', Tabs:'142:9189', ReviewCard:'142:9190', BalanceCard:'144:44', BankCard:'144:48', Banner:'144:81', Toast:'144:82', Dialog:'144:87', Scrim:'144:97', BottomSheet:'144:98', Badge:'145:62', FAB:'145:63', PageDots:'145:78', StepIndicator:'145:99', DividerLabel:'145:100', AvatarStack:'145:104', Tooltip:'145:113', SkeletonLine:'145:115', SkeletonBlock:'145:116', SkeletonCircle:'145:117', ProgressRing:'145:137', Slider:'145:158', DayCell:'146:72', CalendarMonth:'146:73', Key:'146:171', Keypad:'146:172', OtpCell:'146:207', MapPlaceholder:'146:208', Accordion:'146:224', TextArea:'146:240', ButtonDanger:'146:249', BarChart:'148:108', AchievementTile:'148:144', ActionRow:'148:145', PostCard:'148:157', VideoPlayer:'148:182', PriceBlock:'148:189', HeaderLarge:'148:192', SearchFilters:'148:198', ChipIcon:'148:214', SummaryRow:'148:221', Countdown:'148:222', CartRow:'148:234', QtyControl:'148:397', SectionHeader:'38:46', AmountDisplay:'151:2450', PinField:'151:2479', TimerText:'151:2480', KeypadDecimal:'151:2483', IconButton:'151:2527', ToastSuccess:'151:2528', ToastError:'151:2533', AvatarXL:'152:161', CommentRow:'152:163', ProfileHeader:'152:177', Composer:'152:184', SpecialistCard:'152:191', CheckboxRow:'152:213', InputPrefix:'152:214', BottomSheetActions:'152:219', ButtonDangerOutline:'153:178', PhotoPlaceholder:'153:187', ProductCard:'153:220', PromoRow:'153:223', WeekStrip:'156:15249', LogoBlock:'156:15244', CourseCard:'158:15505', MessageInput:'96:42', NewsCard:'100:70', GroupHeader:'164:18629', SliderField:'164:18632', TicketCard:'164:18641', Quote:'172:243', EventCard:'172:248', JobCard:'172:257', ExerciseRow:'172:270', BigTimer:'172:277', BottomBar:'172:280', TrackRow:'179:212', MiniPlayer:'179:223', PlayerControls:'179:236', RideCard:'179:252', ReceiptRow:'179:261', StoryItem:'179:267', LessonRow:'183:241', CertificateRow:'183:242', PayButton:'183:252', AmenityItem:'183:254', FilterButton:'183:259', DateRange:'183:264', PhotoCarousel:'183:275', CardForm:'183:286' };
const mkExt = async (parent, name, { v, props, texts, fill = false } = {}) => {
  let n = await figma.getNodeByIdAsync(EXT[name]);
  if (!n) throw new Error('EXT: нет компонента ' + name + ' (нужен файл udpcHLKVTTYt66l2tiW2AU)');
  if (n.type === 'COMPONENT_SET') { n = v ? (n.children.find(c => c.name === v) || n.children.find(c => c.name.includes(v))) : n.defaultVariant; if (!n) throw new Error('EXT: нет варианта ' + v + ' у ' + name); }
  const NEEDS = /^(SummaryRow|Countdown|CartRow|ReviewCard|PostCard|CommentRow|SpecialistCard)$/;
  if (NEEDS.test(name) && !Object.keys(props || {}).length && !Object.keys(texts || {}).length) throw new Error('EXT: ' + name + ' без props/texts оставит текст-заглушку');
  const i = n.createInstance(); parent.appendChild(i); i.name = name;
  for (const k in (props || {})) { const pk = propKey(i, k); if (!pk) throw new Error('EXT: у ' + name + ' нет свойства ' + k); i.setProperties({ [pk]: props[k] }); }
  for (const k in (texts || {})) { const ts = i.findAll(x => x.type === 'TEXT' && x.name === k); if (!ts.length) throw new Error('EXT: у ' + name + ' нет слоя ' + k); const vals = Array.isArray(texts[k]) ? texts[k] : [texts[k]]; vals.forEach((s, j) => { if (!ts[j]) throw new Error('EXT: у ' + name + ' слоёв ' + k + ' меньше ' + vals.length); ts[j].characters = s; }); }
  if (fill) i.layoutSizingHorizontal = 'FILL';
  return i;
};

// Календарь любого месяца (v1.24.0): CalendarMonth имеет 42 ячейки day-1..42 и свойство Show 6th week. range: [с, по] для диапазона дат.
const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const setCalendar = (cal, { year, month, selected = [], range = null, today = 0, disabledBefore = 0, title } = {}) => {
  const off = (new Date(year, month - 1, 1).getDay() + 6) % 7, days = new Date(year, month, 0).getDate();
  cal.setProperties({ [propKey(cal, 'Month')]: title || (MONTHS[month - 1] + ' ' + year), [propKey(cal, 'Show 6th week')]: off + days > 35 });
  const cells = cal.findAll(n => n.type === 'INSTANCE' && /^day-\d+$/.test(n.name)).sort((a, b) => +a.name.slice(4) - +b.name.slice(4));
  cells.forEach((c, i) => {
    const d = i - off + 1, on = d >= 1 && d <= days;
    c.opacity = on ? 1 : 0;
    const st = !on ? 'Default' : range && d === range[0] ? 'RangeStart' : range && d === range[1] ? 'RangeEnd' : range && d > range[0] && d < range[1] ? 'RangeMid' : selected.includes(d) ? 'Selected' : d === today ? 'Today' : d < disabledBefore ? 'Disabled' : 'Default';
    c.setProperties({ [propKey(c, 'Label')]: on ? String(d) : ' ', State: st });
  });
};
// Полоса недели (WeekStrip): days = 7 чисел, selectedIdx / todayIdx = индекс 0..6
const setWeek = (strip, days, { selectedIdx = -1, todayIdx = -1 } = {}) => {
  strip.findAll(n => /^col-\d+$/.test(n.name)).forEach((col, i) => {
    const d = col.findOne(n => /^day-/.test(n.name));
    d.setProperties({ [propKey(d, 'Label')]: String(days[i]), State: i === selectedIdx ? 'Selected' : i === todayIdx ? 'Today' : 'Default' });
  });
};

// Круг процента (ProgressRing): любой процент и размер; берёт вариант Value=50 или любой другой экземпляр. Шрифты загружены выше.
const setRing = async (ring, pct, size) => {
  if (size) ring.resize(size, size);
  const arc = ring.findOne(n => n.name === 'arc'), lab = ring.findOne(n => n.name === 'label');
  arc.arcData = { ...arc.arcData, startingAngle: -Math.PI / 2, endingAngle: -Math.PI / 2 + 2 * Math.PI * pct / 100 };
  lab.characters = Math.round(pct) + '%';
  if (size >= 96) { const h2 = (await figma.getLocalTextStylesAsync()).find(s => s.name === 'Heading/H2'); await lab.setTextStyleIdAsync(h2.id); }
};
// Слайдер: ширина w и процент 0..100 (дочерние кадры в экземпляре не ресайзятся, поэтому значение задаётся через layoutGrow заливки и остатка)
const setSlider = (sl, w, pct) => { sl.resize(w, 24); sl.findOne(n => n.name === 'fill').layoutGrow = Math.round(pct); sl.findOne(n => n.name === 'rest').layoutGrow = 100 - Math.round(pct); };
// Цвет круга иконки ListRow по смыслу: 'error' | 'success' | 'warning' | 'default'
const setLeadTone = async (row, tone) => {
  const m = { error: ['1:60', '1:59'], success: ['1:62', '1:61'], warning: ['1:64', '1:63'], default: ['1:55', '1:40'] }[tone];
  const lead = row.findOne(n => n.name === 'lead'), g = lead.findOne(n => n.name === 'glyph');
  bindFill(lead, await V(m[0]));
  g.strokes = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await V(m[1]))];
};
