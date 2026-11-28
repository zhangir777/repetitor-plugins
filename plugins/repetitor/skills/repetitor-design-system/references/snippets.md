# Сниппеты для use_figma (v1.25.0)

Копируй в начало скрипта. Весь код рассчитан на `use_figma` (top-level await, `return`). ID переменных и стилей см. `tokens.md`.

## Хелперы

Хелперы лежат одним файлом `references/prelude.js`: вставляй его в начало каждого вызова целиком, дальше пиши только логику экрана.

Эти хелперы уже есть в `prelude.js`: V, bindFill, bindStroke, bindNum (поля `paddingLeft`, `itemSpacing`, `topLeftRadius` …), style, propKey, setProp, загрузка шрифтов Inter Regular, Semi Bold, Bold.

## Текст со стилем и цветом

`mkText(name, chars, textStyleId, colorVar?)` лежит в `prelude.js`. Пример серого текста: `await mkText('sub', 'подпись', 'S:c869f6819c6a89f1efadc800c60c043e51dac393,', await V('1:41'))`.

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

`mkTabBar(parent, active, [{label, iconId} x4])` лежит в `prelude.js`.

## mkSpring, mkRow, setProgress

`mkSpring(parent)` (пружина), `mkRow(parent, { title, subtitle, value, avatar, lead, tag, tagV, chevron, sw })` (ListRow одной строкой) лежат в `prelude.js`. Остался один хелпер, его в прологе нет:

```js
// ProgressBar: доля 0..1 (после этого слой fill нужно искать заново). Заливка считается от ширины экземпляра: сначала поставь FILL, потом setProgress; после смены ширины пересчитай
const setProgress = (inst, share) => { inst.paddingRight = inst.width * (1 - share); };
```

## Header одной строкой

`mkHeader(parent, title, { back, actionIconId })` лежит в `prelude.js`; действие у Header включено по умолчанию, хелпер выключает его сам.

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
- StatTile: `mkPanel(parent, { gap: '1:67' })` (VERTICAL, padding space/16, gap space/4, radius/16, fill surface/card, рамка border/default); внутри число Heading/H1 с цветом text/link, подпись Caption text/secondary. Две плитки в ряд: HORIZONTAL, gap space/8, обе FILL.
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

`mkPanel(parent, { rows })` лежит в `prelude.js` (rows = true: внутри ListRow, padding и gap space/0). Панель с обводкой добавляет к высоте 2 px (N ListRow = 56·N + 2).

Колонка шагов статуса: `const col = figma.createAutoLayout('VERTICAL'); col.fills = []; bindNum(col, 'itemSpacing', await V('18:2'));` затем `(await figma.getNodeByIdAsync('82:41')).createInstance()` для Done, `82:50` для Current, `82:57` для Todo, каждый `layoutSizingHorizontal = 'FILL'`, свойства через `propKey(i, 'Title')`, `propKey(i, 'Subtitle')`, `propKey(i, 'Show line')`; у последнего шага `Show line=false`.

## Красная подпись у Text-кнопки («Выйти», «Удалить»)

Деструктивного варианта кнопки нет. Допустимое исключение: перекрась подпись переменной `text/error` (`VariableID:1:46`). Круглая красная кнопка («Завершить», «Удалить») = `mkIconButton` с `tone: 'danger'`.

```js
const lbl = btn.findOne(n => n.name === 'label');
lbl.fills = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', await V('1:46'))];
```

## Аудит после сборки (правило 11)

Запускай на корневом кадре экрана и на Dark-клоне. Ожидай все массивы пустыми. `budget` (суммарная высота детей больше высоты кадра, формат `id:нужно>есть`) значит, что контент не влезает: сократи, а не растягивай. `wrapped` смотрит только текст внутри экземпляров (перенос в Stepper, ListRow, Tag обычно дефект); `placeholders` может дать ложное срабатывание, если реальное значение совпало с дефолтом (инициалы «АБ»): тогда проверь глазами и пропусти. `modes` не массив, а объект: у Light `{}`, у Dark `{"VariableCollectionId:1:39": "1:2"}`. `clipped` ловит контент, вышедший за свой контейнер (например за content под TabBar); `unboundNums` ловит отступы, зазоры и радиусы без привязки к Spacing/Radius (правило 2). `findAll` обходит и вложенные экземпляры, поэтому у Light и Dark-клона число узлов одинаковое. Запускай аудит ОТДЕЛЬНЫМ вызовом после клонирования: в том же скрипте вложенные экземпляры могут ещё не подгрузиться и дать заниженное число узлов (23 вместо 48). Само число `total` зависит от экрана, пугаться его величины не надо: сверяй, что у Light и его Dark-клона оно ОДИНАКОВО. `detached` ловит рамки с именем компонента (отсоединили экземпляр), ожидай `[]`. `primaryCount` считает видимые Primary и CTA: ожидай не больше 1 (если нужны CTA и Primary сразу, объясни почему). Аудит не проверяет контраст, а зоны касания проверяет только у Button и Chip (Switch и иконки Header попадают под касание всей строки или шапки).

Код аудита лежит в `references/audit.js` (функция `audit(rootId)`): вставь файл в отдельный вызов use_figma и замени `ID_ЭКРАНА`. Текст внутри пузыря ChatBubble на `wrapped` не проверяется (перенос там штатный). В списке забытых дефолтов нет обычных подписей полей («Название», «Описание»): проверяй такие подписи глазами.

Для контраста в Dark проверь скриншотом при масштабе 1 (а не 0.5): особенно инициалы в аватарах и серый текст.

Узлы внутри экземпляров компонентов уже привязаны в самом компоненте. У векторов иконок цвет в обводке (`strokes`), он привязан в компоненте.

## Длинный экран и текст статьи

Экран выше 844 (статья, длинный список). Порядок важен: сначала `resize(390, 844)`, потом высота по содержимому, иначе кадр останется 844.

```js
const screen = figma.createAutoLayout('VERTICAL'); screen.name = 'Article'; screen.itemSpacing = 0;
bindFill(screen, await V('1:47'));
screen.resize(390, 844); screen.primaryAxisSizingMode = 'AUTO';   // ширина 390, высота растёт по содержимому
await mkHeader(screen, 'Статья');                                // Header сверху, в макете не «липкий»
const content = figma.createAutoLayout('VERTICAL'); content.name = 'content'; content.fills = [];
screen.appendChild(content); content.layoutSizingHorizontal = 'FILL';   // высота HUG по умолчанию
for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing']) bindNum(content, f, await V('1:70'));
await mkParagraph(content, 'Текст абзаца…');                      // абзац: Body/M, FILL, перенос строк
```

Элементы статьи (отдельных компонентов нет): заголовок Heading/H2 `mkText` + `textAutoResize='HEIGHT'` + FILL; byline: ряд HORIZONTAL gap space/8 (Avatar S, колонка из имени Label/M и даты Caption text/secondary); обложка: заглушка 358×200 surface/muted с иконкой Image; цитата: ряд из полосы шириной 4 accent/default и текста Body/M; подзаголовок внутри текста Heading/H3. Блок «Читайте также»: NewsCard `Layout=Row`. TabBar на экран статьи не ставят (это деталь, а не вкладка).

## Дата и время записи через Chip

Для выбора даты есть `CalendarMonth` (сетка апреля 2026, см. keys.md); TimePicker нет. Короткий выбор дня и времени собирай из Chip: заголовок SectionHeader «Дата», `mkWrap` и в нём Chip на ближайшие 5-7 дней (подпись «Пн 2», выбранный `State=Selected`, занятые `State=Disabled`); ниже SectionHeader «Время», второй `mkWrap` с Chip слотов («10:00», «10:30»). Chip 44 в высоту, в 358 помещается три-четыре в ряд, ряд сам переносится. Выбранным делай по одному Chip в каждом ряду; оплату и способ выбирай через Option (`State=Selected`), радио-маркера нет.

## График-заглушка и итоговая строка

Компонента графика нет. Заглушка: рамка VERTICAL высотой 200 (FILL по ширине), fill `surface/muted`, радиус `radius/16`, центрирование по обеим осям, внутри иконка Bar Chart и Caption `text/secondary` («График за 1 месяц»); над ней ряд Chip периодов в `mkWrap`. Акцент на итоговой строке ListRow («Итого»): `setTextStyleIdAsync` Heading/H3 на слоях `title` и `value` внутри экземпляра, строка остаётся 56. Цвет суммы: опции `valueTone` / `subTone` в `mkRow`.

## Оверлеи, слоты, скриншоты (v1.22.0)

- Плавающее поверх auto-layout экрана (FAB, Scrim, Badge на вкладке): сначала `parent.appendChild(node)`, потом `node.layoutPositioning = 'ABSOLUTE'` и координаты `x`, `y`. Такие слои audit.js не считает обрезанными.
- В экземпляр нельзя добавлять детей (`appendChild` внутрь instance запрещён). Слот «положи строки в шторку» делай обёрткой-кадром: BottomSheet (ручка и заголовок) и своя панель под ним, или готовый `BottomSheetActions`.
- Скриншоты качай в свою подпапку (`curl -o scratchpad/<имя-агента>/s1.png`), общие имена перезаписываются параллельными агентами.
- Dialog над экраном с CTA: Primary в Dialog допустим, audit покажет `primaryCount` 2, это норма.

## Календарь, бейджи, логотип (v1.23.0)

```js
// Календарь на любой месяц
const cal = await mkExt(content, 'CalendarMonth');
setCalendar(cal, { year: 2026, month: 11, selected: [14], today: 9, disabledBefore: 9 });   // ноябрь 2026: 6 недель, высота 398

// Неделя для записи
const wk = await mkExt(content, 'WeekStrip', { fill: true });
setWeek(wk, [9, 10, 11, 12, 13, 14, 15], { selectedIdx: 3, todayIdx: 1 });

// Строка чата: время и счётчик справа
const row = await mkRow(panel, { title: 'Айгуль Н.', subtitle: 'Ты: увидимся завтра' });   // или экземпляр ListRow
row.setProperties({ [propKey(row, 'Show meta')]: true, [propKey(row, 'Time')]: '12:40', [propKey(row, 'Show value')]: false });
const bd = row.findOne(n => n.name === 'badge'); bd.setProperties({ [propKey(bd, 'Count')]: '3' });

// Бейдж на вкладке TabBar
tabBar.setProperties({ [propKey(tabBar, 'Badge Messages')]: true });
const tb = tabBar.findOne(n => n.name === 'tab-Messages').findOne(n => n.name === 'badge'); tb.setProperties({ [propKey(tb, 'Count')]: '5' });

// Логотип на экране входа
await mkExt(content, 'LogoBlock', { props: { Name: 'Здоровье+', Tagline: 'Аптека и запись к врачу', Mark: 'З' } });
```

## Диапазон дат, кольцо, слайдер (v1.24.0)

```js
const cal = await mkExt(content, 'CalendarMonth');
setCalendar(cal, { year: 2026, month: 12, range: [10, 14], today: 3, disabledBefore: 3 });

const ring = await mkExt(content, 'ProgressRing', { v: 'Value=0' });   // подойдёт любой вариант
await setRing(ring, 62, 120);

const sl = await mkExt(content, 'Slider', { fill: true });
setSlider(sl, sl.width, 70);                                          // ширина после FILL, процент 0..100

const row = await mkRow(panel, { title: 'Неверно: вопрос 4', subtitle: 'Ваш ответ: 12', lead: 'Close Circle', time: '1/2' });
await setLeadTone(row, 'error');

await mkExt(content, 'CourseCard', { props: { Title: 'Алгебра 8 класс', Meta: '24 урока · 12 ч', 'Progress label': 'Пройдено 40%' } });
```
