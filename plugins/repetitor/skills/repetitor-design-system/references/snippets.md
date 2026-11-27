# Сниппеты для use_figma (v1.12.0)

Копируй в начало скрипта. Весь код рассчитан на `use_figma` (top-level await, `return`). ID переменных и стилей см. `tokens.md`.

## Хелперы

Все хелперы ниже одним блоком: `references/prelude.js` (вставляй в начало каждого вызова целиком).

```js
const V = id => figma.variables.getVariableByIdAsync(id.startsWith('VariableID:') ? id : 'VariableID:' + id); // можно '1:48' или 'VariableID:1:48'
const bindFill = (n, v) => { n.fills = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; };
const bindStroke = (n, v, w = 1) => { n.strokes = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; n.strokeWeight = w; };
const bindNum = (n, field, v) => n.setBoundVariable(field, v); // 'paddingLeft','paddingTop','itemSpacing','topLeftRadius'...
const style = (t, hash) => t.setTextStyleIdAsync(hash.startsWith('S:') ? hash : 'S:' + hash + ',');  // хэш или полный ID из tokens.md
const propKey = (inst, name) => Object.keys(inst.componentProperties).find(k => k.startsWith(name + '#'));
const setProp = (inst, name, val) => inst.setProperties({ [propKey(inst, name)]: val });
// шрифты перед любым текстом
await figma.loadFontAsync({family:'Inter', style:'Regular'});
await figma.loadFontAsync({family:'Inter', style:'Semi Bold'});
await figma.loadFontAsync({family:'Inter', style:'Bold'});
```

## Текст со стилем и цветом

```js
const mkText = async (name, chars, hash, colorVar) => {   // colorVar: переменная цвета, например await V('1:41') для text/secondary (по умолчанию text/primary)
  const t = figma.createText(); t.name = name; t.characters = chars;
  await style(t, hash); bindFill(t, colorVar || await V('1:40')); return t;
};
```

## Карточка-панель (контейнер без компонента)

Если готового компонента нет (блок «Итого», карточка курьера, информационная панель, группа строк настроек), допустим контейнер из токенов. Это единственное исключение из правила 4: только контейнер, содержимое по-прежнему из компонентов и текстовых стилей.

```js
const card = figma.createAutoLayout('VERTICAL');
card.name = 'card';
bindFill(card, await V('1:48'));            // surface/card
bindStroke(card, await V('1:50'));          // border/default
for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(card, f, await V('1:78')); // radius/16
for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) bindNum(card, f, await V('1:70'));            // space/16
bindNum(card, 'itemSpacing', await V('1:68'));                                                                            // space/8
parent.appendChild(card); card.layoutSizingHorizontal = 'FILL';
```

Если внутри панели лежат ListRow, у панели padding и gap = `space/0` (`VariableID:18:2`): ListRow уже даёт свой padding 16/12, иначе отступ удвоится. Между строками ставь Divider. Для обычного контента внутри панели padding space/16.

Прозрачные служебные контейнеры (`createAutoLayout` без назначения): сразу `frame.fills = []`.

## Экземпляр варианта

```js
const set = await figma.getNodeByIdAsync('2:137');                       // Button
const v = set.children.find(c => c.name === 'Type=Primary, State=Default, Size=L');
const btn = v.createInstance(); parent.appendChild(btn); btn.layoutSizingHorizontal = 'FILL';
setProp(btn, 'Label', 'Войти');
```

Для одиночного компонента (Header, TutorCard, ListRow) берут `getNodeByIdAsync(id)` и `createInstance()`.

`createInstance()` кладёт узел на страницу в (0,0). Если экземпляр нужен только чтобы прочитать свойства или слои, после чтения вызови `inst.remove()`; иначе он останется мусором в углу страницы.

## Переопределение вложенного текста / иконки

```js
inst.findOne(n => n.name === 'initials').characters = 'МГ';       // шрифт Inter загружен выше
inst.findOne(n => n.name === 'icon-action').swapComponent(await figma.getNodeByIdAsync('1:114'));
// Перекраска иконки (проверено, работает на экземпляре; после присвоения перечитай boundVariables, чтобы убедиться):
const g = icon.children[0];   // слой glyph
g.strokes = [figma.variables.setBoundVariableForPaint(g.strokes[0], 'color', await V('1:41'))];   // text/secondary
```

## Тёмная версия экрана

```js
const theme = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:1:39');
const dark = screen.clone(); dark.name = screen.name.replace('Light', 'Dark');
const maxRight = Math.max(...figma.currentPage.children.map(c => c.x + c.width));   // нужен только для запасного варианта
dark.x = screen.x; dark.y = screen.y + 944;   // по умолчанию ПОД своим Light (пара рядом); если там занято: dark.x = maxRight + 100, dark.y = screen.y (конец ряда, шаг 100)
dark.setExplicitVariableModeForCollection(theme, '1:2');
```

## TabBar с подписями и иконками под продукт

```js
// шрифты Inter Regular и Semi Bold загружены заранее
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
```

## mkSpring, mkRow, setProgress

```js
const mkSpring = parent => {   // пустой кадр без заливки, раздвигает контент (кнопки вниз, EmptyState по центру)
  const s = figma.createAutoLayout(); s.name = 'spring'; s.fills = [];
  parent.appendChild(s); s.layoutSizingVertical = 'FILL'; s.layoutSizingHorizontal = 'FILL'; return s;
};
// ListRow одной строкой. Нужные Show-флаги включаются сами. Шрифты Regular/Semi Bold загрузи заранее.
// o: { title, subtitle, value, avatar:'АБ', lead:'50:40' (id компонента иконки), tag:'Закрыт', tagV:'3:140' (вариант Tag), chevron, sw:true|'on' }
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
// ProgressBar: доля 0..1 (после этого слой fill нужно искать заново)
const setProgress = (inst, share) => { inst.paddingRight = inst.width * (1 - share); };
```

## Header одной строкой

```js
const mkHeader = async (parent, title, { back = true, actionIconId = null } = {}) => {
  const h = (await figma.getNodeByIdAsync('4:17')).createInstance(); parent.appendChild(h); h.layoutSizingHorizontal = 'FILL';
  setProp(h, 'Title', title); setProp(h, 'Show back', back); setProp(h, 'Show action', !!actionIconId);   // действие включено по умолчанию: выключай явно
  if (actionIconId) h.findOne(n => n.name === 'icon-action').swapComponent(await figma.getNodeByIdAsync(actionIconId));
  return h;
};
```

## Мелкие рецепты

```js
// Панель настроек: ListRow + Divider, padding и gap = space/0 (VariableID:18:2)
//   card = карточка-панель, bindNum(card, 'paddingLeft'|…|'itemSpacing', await V('18:2')); внутри ListRow, Divider, ListRow …; всё FILL.
// Ряд кнопок 50/50: auto-layout HORIZONTAL, gap space/8 (1:68), обе кнопки layoutSizingHorizontal = 'FILL' (Primary L + Secondary L).
// Ряд «иконка + текст» (адрес, удобство): HORIZONTAL, counterAxisAlignItems='CENTER', gap space/8; иконка 24 (swap), текст Body/S или Caption, цвет text/secondary.
// Строка «цена + период»: HORIZONTAL, counterAxisAlignItems='MAX' (по базовой линии), gap space/4: цена Heading/H3 + период Caption text/secondary.
// Две пружины для центра: mkSpring до и после блока (EmptyState), кнопку ставь после нижней.
// Фото-заглушка: auto-layout VERTICAL по центру, fill surface/muted, radius/16 (миниатюра radius/12), внутри экземпляр Image 24; размеры 358×200 или 88×88.
```

## ListingCard

```js
const lc = await figma.getNodeByIdAsync('44:86');
const card = lc.children.find(v => v.name === 'Layout=Card').createInstance();   // или 'Layout=Row'
parent.appendChild(card); card.layoutSizingHorizontal = 'FILL';
setProp(card, 'Price', '180 000 ₸ / мес'); setProp(card, 'Title', '2-комнатная, 54 м²'); setProp(card, 'Address', 'Алматы, ул. Абая 10');
setProp(card, 'Show tag', false);
setProp(card, 'Favorite', '44:59');   // «добавлено» = Heart Filled (передай id компонента иконки)
```

## Пружина, строка секции, перенос тегов

```js
// Пружина в вертикальном контейнере (кнопки прижать вниз):
const spring = figma.createAutoLayout(); spring.name = 'spring'; spring.fills = [];
parent.appendChild(spring); spring.layoutSizingVertical = 'FILL'; spring.layoutSizingHorizontal = 'FILL';
// В горизонтальной строке пружина раздувает высоту до 100. Вместо неё: row.primaryAxisAlignItems = 'SPACE_BETWEEN'.

// Строка секции «Заголовок · Все»:
const row = figma.createAutoLayout('HORIZONTAL'); row.fills = []; row.counterAxisAlignItems = 'CENTER';
row.primaryAxisAlignItems = 'SPACE_BETWEEN'; parent.appendChild(row); row.layoutSizingHorizontal = 'FILL';
// внутрь: mkText Heading/H3 и экземпляр Button Type=Text (layoutSizingHorizontal = 'HUG')

// Ряд тегов-фильтров с переносом:
const tags = figma.createAutoLayout('HORIZONTAL'); tags.fills = []; tags.layoutWrap = 'WRAP';
bindNum(tags, 'itemSpacing', await V('1:68')); bindNum(tags, 'counterAxisSpacing', await V('1:68'));   // space/8
```

## Chip, SectionHeader, EmptyState

```js
// Ряд слотов времени (Chip 38:45), выбранный один
const row = figma.createAutoLayout('HORIZONTAL'); row.fills = []; row.layoutWrap = 'WRAP';
bindNum(row, 'itemSpacing', await V('1:68')); bindNum(row, 'counterAxisSpacing', await V('1:68'));
parent.appendChild(row); row.layoutSizingHorizontal = 'FILL';
const chip = await figma.getNodeByIdAsync('38:45');
for (const [t, sel] of [['10:00', false], ['10:30', true], ['11:00', false]]) {
  const c = chip.children.find(v => v.name === (sel ? 'State=Selected' : 'State=Default')).createInstance();
  row.appendChild(c); setProp(c, 'Label', t);
}
// SectionHeader 38:46
const sh = (await figma.getNodeByIdAsync('38:46')).createInstance(); parent.appendChild(sh); sh.layoutSizingHorizontal = 'FILL';
setProp(sh, 'Title', 'Последние операции'); setProp(sh, 'Action', 'Все');   // без действия: setProp(sh, 'Show action', false)
// EmptyState 38:61
const es = (await figma.getNodeByIdAsync('38:61')).children.find(v => v.name === 'Size=Screen').createInstance();
parent.appendChild(es); es.layoutSizingHorizontal = 'FILL';
setProp(es, 'Title', 'Записей пока нет'); setProp(es, 'Text', 'Выберите врача и время приёма');
setProp(es, 'Icon', '1:141');   // id иконки Calendar
```

## Плитка статистики и карточка проекта (без компонента)

Хелперы те же (`createAutoLayout`, `bindFill`, `bindStroke`, `bindNum`, привязка текста и стиля из раздела «Текст со стилем и цветом»). Структура проверена на экранах раунда 9.
- StatTile: card (VERTICAL, padding space/16, gap space/4, radius/16, fill surface/card, рамка border/default); внутри число Heading/H1 с цветом text/link, подпись Caption text/secondary. Две плитки в ряд: HORIZONTAL, gap space/8, обе FILL.
- ProjectCard: card как выше (gap space/12); сверху ряд: иконка (Folder) в круге 32 accent/subtle, название Label/M (FILL), счётчик Caption text/secondary; снизу ProgressBar. Сначала `layoutSizingHorizontal='FILL'` у ProgressBar, потом `setProgress` (ширина считается от `inst.width`).
- Строка задачи: HORIZONTAL, gap space/12, counterAxisAlignItems CENTER, высота 56; Checkbox, текст Body/M FILL (выполнено: цвет text/disabled), справа Tag или время Caption.

## Экземпляры наборов и текст в Input

```js
// SegmentedControl: инстанцируй ВАРИАНТ (60:36 / 60:43 / 60:50), не набор 60:57
const seg = (await figma.getNodeByIdAsync('60:36')).createInstance(); parent.appendChild(seg); seg.layoutSizingHorizontal = 'FILL';
seg.setProperties({ [propKey(seg,'Label 1')]: 'Туда-обратно', [propKey(seg,'Label 2')]: 'В одну сторону', [propKey(seg,'Show 3')]: false });
seg.setProperties({ Active: '2' });   // второе состояние («Прошедшие») показывай вторым экраном или вторым кадром, не клонируй компонент
// Stepper: вариант 60:58; State=Min ставь на нижней границе
const st = (await figma.getNodeByIdAsync('60:58')).createInstance(); st.setProperties({ [propKey(st,'Title')]: 'Взрослые', [propKey(st,'Value')]: '2' });
// Input: значение и подсказка это слои, а не свойства; ищи по имени слоя внутри экземпляра
const val = inp.findOne(n => n.type === 'TEXT' && n.name === 'value'); await figma.loadFontAsync(val.fontName); val.characters = 'Алматы';
```

PlanCard: вариант Default 50:841; свойства `Title`, `Price`, `Period`, `Show badge` ищи через `propKey`.

## Обложка, строка загрузки, мини-плеер

- Обложка: `figma.createFrame()` 56×56 (или 358×340), заливка surface/muted, radius/12 (крупная radius/16), внутри экземпляр `Content/Image` по центру (auto-layout CENTER/CENTER).
- Строка загрузки: панель-контейнер (VERTICAL, padding space/16 по бокам и space/12 сверху и снизу, gap space/8), внутри ряд (обложка 40, тексты FILL, Download или Tag) и ProgressBar. FILL у ProgressBar до `setProgress`.
- Мини-плеер: панель 358×64 над TabBar (см. таблицу в SKILL.md); в экране он стоит между content и TabBar, content короче на 72.

## mkPanel (панель-контейнер одной строкой)

```js
// rows = true: внутри лежат ListRow (padding и gap space/0). Иначе padding space/16, gap space/8.
// Панель с обводкой добавляет к высоте 2 px (N ListRow = 56*N + 2).
const mkPanel = async (parent, { rows = false } = {}) => {
  const c = figma.createAutoLayout('VERTICAL'); c.name = 'panel';
  bindFill(c, await V('1:48')); bindStroke(c, await V('1:50'));
  for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(c, f, await V('1:78'));
  const pad = await V(rows ? '18:2' : '1:70'), gap = await V(rows ? '18:2' : '1:68');
  for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) bindNum(c, f, pad);
  bindNum(c, 'itemSpacing', gap);
  parent.appendChild(c); c.layoutSizingHorizontal = 'FILL'; return c;
};
```

Колонка шагов статуса: `const col = figma.createAutoLayout('VERTICAL'); col.fills = []; bindNum(col, 'itemSpacing', await V('18:2'));` затем `(await figma.getNodeByIdAsync('82:41')).createInstance()` для Done, `82:50` для Current, `82:57` для Todo, каждый `layoutSizingHorizontal = 'FILL'`, свойства через `propKey(i, 'Title')`, `propKey(i, 'Subtitle')`, `propKey(i, 'Show line')`; у последнего шага `Show line=false`.

## Красная подпись у Text-кнопки («Выйти», «Удалить»)

Деструктивного варианта кнопки нет. Допустимое исключение: перекрась подпись переменной `text/error` (`VariableID:1:46`).

```js
const lbl = btn.findOne(n => n.name === 'label');
lbl.fills = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', await V('1:46'))];
```

## Аудит после сборки (правило 11)

Запусти на корневом кадре экрана (и на Dark-клоне). Ожидай все массивы пустыми. `budget` (суммарная высота детей больше высоты кадра, формат `id:нужно>есть`) значит, что контент не влезает: сократи, а не растягивай. `wrapped` смотрит только текст внутри экземпляров (перенос в Stepper, ListRow, Tag обычно дефект); `placeholders` может дать ложное срабатывание, если реальное значение совпало с дефолтом (инициалы «АБ»): тогда проверь глазами и пропусти. `modes` не массив, а объект: у Light `{}`, у Dark `{"VariableCollectionId:1:39": "1:2"}`. `clipped` ловит контент, вышедший за свой контейнер (например за content под TabBar); `unboundNums` ловит отступы, зазоры и радиусы без привязки к Spacing/Radius (правило 2). `findAll` обходит и вложенные экземпляры, поэтому у Light и Dark-клона число узлов одинаковое. Запускай аудит ОТДЕЛЬНЫМ вызовом после клонирования: в том же скрипте вложенные экземпляры могут ещё не подгрузиться и дать заниженное число узлов (23 вместо 48). Само число `total` зависит от экрана, пугаться его величины не надо: сверяй, что у Light и его Dark-клона оно ОДИНАКОВО. `detached` ловит рамки с именем компонента (отсоединили экземпляр), ожидай `[]`. `primaryCount` считает видимые Primary и CTA: ожидай не больше 1 (если нужны CTA и Primary сразу, объясни почему). Аудит не проверяет контраст, а зоны касания проверяет только у Button и Chip (Switch и иконки Header попадают под касание всей строки или шапки).

```js
const root = await figma.getNodeByIdAsync('ID_ЭКРАНА');
const unboundFills = [], unboundStrokes = [], textNoStyle = [], small = [], offScale = [], fixedText = [], overflow = [], placeholders = [], wrapped = [], budget = [];
const DEFAULTS = ['Кнопка', 'Заголовок', 'Слот', 'Тег', 'Подпись', 'Название', 'Описание', '0 ₸', 'АБ', 'Пока ничего нет', 'Здесь появится содержимое', '180 000 ₸ / мес', '2-комнатная, 54 м²', 'Алматы, ул. Абая 10', 'Айгерим Сериккызы', 'Математика, ЕНТ', '4.9 · 120 отзывов', 'от 5 000 ₸ / час', 'Вариант ответа', 'Вариант 1', 'Вариант 2', 'Вариант 3', 'Выберите', 'Значение'];   // если реальный текст экрана совпал со списком (например, поле «Название»), это ложное срабатывание   // забытые дефолтные тексты компонентов системы (реальные defaultValue; список один для любого домена, доменные плейсхолдеры проверяй глазами); «Все» не входит: оно бывает осознанным. Плейсхолдеры Input Default проверь глазами
const unboundNums = [], clipped = [], detached = []; let primaryCount = 0;
const vis = n => { for (let p = n; p && p !== root.parent; p = p.parent) if (p.visible === false) return false; return true; };   // узел и все его предки видимы
const inInst = n => { for (let p = n.parent; p && p !== root.parent; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };   // текст внутри экземпляра компонента
const COMP = ['Button','Input','Tag','Avatar','TutorCard','ListingCard','Header','ListRow','TabBar','Switch','Divider','Chip','SectionHeader','EmptyState','ProgressBar','Option','PlanCard','StepRow','Stepper','SegmentedControl','Checkbox'];
const all = root.findAll(() => true);
const bound = p => p.boundVariables && p.boundVariables.color;
const rb = root.absoluteBoundingBox;
for (const n of all) {
  const b = n.absoluteBoundingBox;
  if (n !== root && n.visible !== false && b && (b.x < rb.x - 0.5 || b.y < rb.y - 0.5 || b.x + b.width > rb.x + rb.width + 0.5 || b.y + b.height > rb.y + rb.height + 0.5)) overflow.push(n.id);
  if (n.type === 'TEXT') {
    if (!n.textStyleId) textNoStyle.push(n.id);
    if (n.textAutoResize === 'NONE') fixedText.push(n.id);
    if (vis(n) && inInst(n) && n.fontSize <= 20 && n.height > (n.lineHeight && n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value : n.fontSize * 1.3) * 1.5) wrapped.push(n.id);   // текст в 2+ строки: проверь, нужен ли перенос (в Stepper, ListRow, Tag фиксированной высоты это дефект)
    if (DEFAULTS.includes(n.characters) && vis(n)) placeholders.push(n.id);   // скрытые слои (Show … = false) не считаем
  }
  if ('fills' in n && Array.isArray(n.fills) && n.type !== 'INSTANCE' && n.fills.some(f => f.type === 'SOLID' && f.visible !== false) && !n.fills.every(bound)) unboundFills.push(n.id);
  if ('strokes' in n && n.type !== 'INSTANCE' && n.strokes.some(s => s.type === 'SOLID') && !n.strokes.every(bound)) unboundStrokes.push(n.id);
  if (n.type === 'INSTANCE' && (n.name.startsWith('Button') || n.name.startsWith('Chip')) && n.height < 44) small.push(n.id);
  if (n.type === 'FRAME' && n.layoutMode === 'VERTICAL' && n.primaryAxisSizingMode === 'FIXED') {   // бюджет высоты: дети не влезают в кадр фиксированной высоты (794 > 788)
    const ch = n.children.filter(c => c.visible !== false && c.layoutPositioning !== 'ABSOLUTE');
    const need = ch.reduce((a, c) => a + c.height, 0) + n.itemSpacing * Math.max(ch.length - 1, 0) + n.paddingTop + n.paddingBottom;
    if (need > n.height + 0.5) budget.push(n.id + ':' + Math.round(need) + '>' + Math.round(n.height));
  }
  if (n.type === 'INSTANCE' && n.variantProperties && ['Primary','CTA'].includes(n.variantProperties.Type) && vis(n)) primaryCount++;   // правило 6: одна главная кнопка на экран
  if (n.type === 'FRAME' && n !== root && COMP.some(c => n.name === c || n.name.startsWith(c + ' '))) detached.push(n.id);   // отсоединённый компонент (рамка с именем компонента)
  if (n.type === 'FRAME' && n !== root && n.layoutMode !== 'NONE' && b) {   // контент вышел за границы контейнера (clipsContent режет молча)
    for (const ch of n.children) { const cb = ch.absoluteBoundingBox; if (ch.visible !== false && cb && (cb.x < b.x - 0.5 || cb.y < b.y - 0.5 || cb.x + cb.width > b.x + b.width + 0.5 || cb.y + cb.height > b.y + b.height + 0.5)) clipped.push(ch.id); }
  }
  if (n.type !== 'INSTANCE' && n !== root && 'boundVariables' in n) {   // правило 2: отступы и радиусы привязаны к переменным
    const bv = n.boundVariables || {};
    if ('layoutMode' in n && n.layoutMode !== 'NONE') for (const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) if (n[k] > 0 && !bv[k]) unboundNums.push(n.id + ':' + k);
    if ('layoutMode' in n && n.layoutMode !== 'NONE' && n.primaryAxisAlignItems !== 'SPACE_BETWEEN' && n.itemSpacing > 0 && !bv.itemSpacing) unboundNums.push(n.id + ':itemSpacing');
    if ('topLeftRadius' in n && n.topLeftRadius > 0 && !bv.topLeftRadius) unboundNums.push(n.id + ':radius');
  }
  if ('layoutMode' in n && n.layoutMode !== 'NONE' && n.type !== 'INSTANCE') {
    for (const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing']) if (n[k] % 4 !== 0) offScale.push(n.id + ':' + k);
  }
}
return { total: all.length, unboundFills, unboundStrokes, textNoStyle, small, offScale, fixedText, overflow, clipped, unboundNums, placeholders, wrapped, budget, detached, primaryCount, modes: root.explicitVariableModes };   // modes у Dark-клона должен содержать режим '1:2' коллекции Theme   // overflow ловит кнопку, не влезшую в 844
```

Для контраста в Dark проверь скриншотом при масштабе 1 (а не 0.5): особенно инициалы в аватарах и серый текст.

Узлы внутри экземпляров компонентов уже привязаны в самом компоненте. У векторов иконок цвет в обводке (`strokes`), он привязан в компоненте.
