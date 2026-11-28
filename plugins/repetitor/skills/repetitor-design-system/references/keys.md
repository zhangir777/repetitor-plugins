# Figma: ключи и ID (v1.30.0)

Файл: **Репетитор рядом — Design System**
fileKey: `udpcHLKVTTYt66l2tiW2AU`
URL: https://www.figma.com/design/udpcHLKVTTYt66l2tiW2AU

> Где указано «set NN:NN», это набор вариантов (COMPONENT_SET): у него нет `createInstance`. Инстанцируй вариант (ID в тексте раздела: `getNodeByIdAsync(<ID варианта>)` → `createInstance()`), затем меняй вариант через `setProperties`. Имя свойства ищи через `propKey(inst, 'Label 1')`. Коллекция Theme это не узел: `figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:1:39')`, а не `getNodeByIdAsync`. Готовый пролог для каждого вызова use_figma: `references/prelude.js`.

Как использовать:
- В этом же файле: `figma.getNodeByIdAsync('<id>')` и `createInstance()` (id из колонки ID).
- Библиотека опубликована (последняя публикация = версия плагина); работай всё равно в этом же файле (страница sandbox), ID берёшь отсюда. Колонка key нужна для будущей публикации, `importComponentByKeyAsync` не проверялся.
- Свойства задавай через `inst.setProperties({[ключ]: значение})`. Ключи с `#...` ищи так: `Object.keys(inst.componentProperties).find(k => k.startsWith('Label#'))`.

## Страницы

| Страница | ID |
|---|---|
| Cover | 0:1 |
| Read me | 1:93 |
| Colors | 1:95 |
| Typography | 1:96 |
| Spacing & Radius | 1:97 |
| Icons | 1:98 |
| Button | 1:100 |
| Input | 1:101 |
| Tag & Avatar | 1:102 |
| Cards & Navigation | 1:103 |
| Key screens | 1:105 |
| Archive | 1:106 |
| sandbox (тестовая; там кадры прошлых прогонов TEST-*, не удаляй чужие, новые ставь правее: `maxRight = max(x + width)` по всем кадрам страницы, новый `x = maxRight + 100`, `y = 100`, не от левого края последнего кадра; Dark-клон можно положить под свой Light: `y + 944`; на странице уже 70+ кадров, новые окажутся при x около 30000, находи их по возвращённым ID. Свою работу можно держать в отдельной Section с префиксом TEST-) | 1:107 |

## Компоненты

### Button (set 2:137, key `2c50560a9269418ebdddf936b0f9a3f2d8b2a716`)
32 варианта. Имя варианта: `Type=<T>, State=<S>, Size=<Z>`.
- Type: Primary | Secondary | CTA | Text
- State: Default | Hover | Pressed | Disabled
- Size: M (высота 40) | L (высота 48)
- Свойства: `Label#2:0` TEXT (по умолч. «Кнопка»), `Show icon#2:33` BOOLEAN (false), `Icon#2:66` INSTANCE_SWAP (Actions/Plus).
- Слои: `icon-left`, `label`.
- Ключ первого варианта: `47368edf0e981fabb755032d000f36dc5bd50117`.
- Для вставки берут вариант `State=Default`, состояния Hover/Pressed/Disabled показывают только в прототипе.

### Input (set 3:137, key `99e66e860a12ed2f4ef10f23922f50a24bd2273f`)
20 вариантов. `Type=<T>, State=<S>`.
- Type: Text | Password (глаз справа) | Search (лупа слева) | Select (шеврон вниз справа; для списков и дат; ключи Select Default 3901bc718f53f361f293ef4c6f944609873c2f0c, Focus 08c953f66b2d3652e9cd156414d69f958bcda4b1, Filled 098599c8eb6d0f2e8991c1338e2b386298cf1dc8, Error 7bacd7fc311d1f9756ca06e397f79dc92537dfc7, Disabled 3a9bfbee937ade3b644f43573c73da0e5eb9a6d3)
- State: Default | Focus | Filled | Error | Disabled
- Свойства: `Label#3:0` TEXT, `Show label#3:48` BOOLEAN, `Show helper#3:64` BOOLEAN.
- Слои: `label`, `field` (внутри `icon-left`, `value`, `icon-right`), `helper`. Значение и подсказку правят текстом слоя `value` и `helper` внутри экземпляра. В State=Default слой `value` служит плейсхолдером (серый), в Filled это введённое значение. Отдельного суффикса валюты («₸») и многострочного поля нет: валюту пиши в само значение.
- Иконки `icon-left`/`icon-right` в экземпляре недоступны (включены только у Password, Search и Select; у Text скрыты и в экземпляре их слоёв нет). Высота: 100 с подписью и подсказкой, 76 без подсказки (`Show helper=false`), 48 без обоих. Высота поля 48, ширина по умолчанию 320, растягивается (`layoutSizingHorizontal='FILL'`).

### Tag (set 3:148, key `07b6dfaabe66841ea748ca3b2ec23cad22fd1653`)
Свойство `Label#3:80` TEXT. Варианты `Variant=<V>`:

| Variant | ID | key |
|---|---|---|
| Neutral | 3:138 | 92a8a9b5df291aa415195dd1dc2898ffd414bcf0 |
| Primary | 3:140 | 7178c1f8ddc598ae6fa2a31207ab08257b7dee29 |
| Success | 3:142 | 93c33675ce93cf77cd0ceb2fb05f7ac08de6b68e |
| Warning | 3:144 | 0df223d89bf98096203df1083371e7ca1901a991 |
| Error | 3:146 | 9fd1eb0d4ebd7bb83ff240e696f14047aeabee39 |

### Avatar (set 3:155, key `aab81c05b346ea26d138392d672d545f030f4e0b`)
Свойство `Initials#3:86` TEXT. Варианты `Size=<S>`:

| Size | px | ID | key |
|---|---|---|---|
| S | 32 | 3:149 | d34978dbfdf75fbbc51c6180b4d843e8e0390c0a |
| M | 48 | 3:151 | a1c2c042eaca6770ca337823a1d1a332b47a7fc1 |
| L | 64 | 3:153 | d00fd615efab0de3a4ee70e31d2d8aaa8ce0f5b9 |

Слой текста внутри: `initials`.

### TutorCard (component 4:2, key `2f12061ab532d234b5577a575d81bb380d889310`)
Ширина 358. Свойства: `Name#4:0`, `Subject#4:1`, `Rating#4:2`, `Price#4:3` (TEXT), `Show tag#4:4` BOOLEAN.
Универсальная карточка «аватар + название + подзаголовок + рейтинг + цена + тег»: подходит для репетитора, ресторана, курса, товара. `Rating` это одна строка целиком (по умолчанию «4.9 · 120 отзывов»), правь её полностью. Внутри вложенные экземпляры `avatar` (Size M) и `tag` (Neutral). Подпись тега меняют так: `inst.findOne(n=>n.name==='tag').findOne(n=>n.name==='label').characters = '...'`. Инициалы: слой `initials`.

### Header (component 4:17, key `b596c1c238dd3b1a498f477ab2af80b39fc4cefd`)
390×56. Свойства: `Title#4:5` TEXT, `Show back#4:6` BOOLEAN, `Show action#4:7` BOOLEAN, `Show action 2#161:0` BOOLEAN (второе действие слева от первого; слои `icon-action` и `icon-action-2`, иконки меняй `swapComponent`; при двух действиях заголовок смещается влево на 6 px). Заголовок по центру, слоты слева и справа шириной 44 px (иконка 24 внутри; касание на всю высоту Header 56, высота самого слота в Figma 24). Слои `icon-back` (Arrow Left) и `icon-action` (по умолчанию Bell). Иконку меняют: `inst.findOne(n=>n.name==='icon-action').swapComponent(iconComponent)`.

### ListRow (component 14:23, key `46373a43e1552f3a093b2e8fd80968d1633d98e0`)
Строка списка 358×56 (высота фиксирована, длинный текст не переносится). Собственный padding 16/12 (по бокам 16, сверху и снизу 12), gap 12, без заливки. Слои по порядку: `avatar` (S), `texts` (`title`, `subtitle`), `tag`, `value`, `switch`, `chevron`.
Свойства: `Title#14:0`, `Subtitle#14:1`, `Value#14:2` (TEXT); `Show lead#50:0` (BOOLEAN, false: ведущая иконка в круге 32 accent/subtle, слой `lead` > `lead-icon`; вместе с `Show avatar` не включай), `Lead icon#50:1` INSTANCE_SWAP (по умолч. Book 50:40; передай id компонента иконки); `Show avatar#14:3`, `Show subtitle#14:4`, `Show value#14:5` (BOOLEAN, по умолч. true); `Show tag#18:0`, `Show chevron#18:1`, `Show switch#18:2` (BOOLEAN, по умолч. false); `Switch#18:3` INSTANCE_SWAP (Switch Off; для «вкл» передай id `18:35`).
Инициалы: `avatar > initials`. Подпись тега: `tag > label` (`.characters`), вид тега меняют `tag.swapComponent(<Tag variant>)`.
Брать для строк заказа, корзины, итогов («Доставка 500 ₸», Show avatar=false), настроек (Show switch или Show chevron), тренировок со статусом (Show tag). Растягивать `layoutSizingHorizontal='FILL'`.

### Chip (set 38:45, key `94fa89d41759d48c6f8d2306f87968f931c58daf`)
Чип для слота времени, даты, фильтра. Высота 44, ширина по тексту (HUG), padding 16, radius/full. Свойство `Label#38:0` TEXT. Варианты `State=<S>`:

| State | ID | key |
|---|---|---|
| Default | 38:39 | b23301b44f7b63d99fa8700d0e5056c246bfc3f2 |
| Selected | 38:41 | 78be072a321424c9e396d49d063ebd3ba01ef6d5 |
| Disabled | 38:43 | 923bc015e0608ad3e57ae4d310d612a4c7d76dda |

Default: фон surface/card и рамка border/strong; Selected: синий accent/default, белый текст; Disabled: серый фон, текст disabled. Слой текста `label`.

### SectionHeader (component 38:46, key `98928565fa6d9ede00ac9a9d81227fdaa6dcfa6c`)
358×28. Заголовок H3 слева, действие Label/M цветом text/link справа. Свойства: `Title#38:4`, `Action#38:5` (TEXT), `Show action#38:6` BOOLEAN (true). Растягивать FILL.

### EmptyState (set 38:61, key `a1fa1d953b15202e1569169588b3396be2df97c9`)
Круг с иконкой, заголовок, пояснение. Варианты `Size=Section` (38:49, key 428ba825a2e2736d9c3a6c7bbf2d6efbc67c452e, круг 48, заголовок Label/M) и `Size=Screen` (38:55, key de9961b81720bbba3bd9cab1a01769d090847fa2, круг 64, заголовок H3). Свойства: `Title#38:7`, `Text#38:10` (TEXT), `Icon#38:13` INSTANCE_SWAP (по умолчанию Info; передай id компонента иконки). Кнопки в компоненте нет. Растягивать FILL.

### ListingCard (set 44:86, key `968a2b8b00ad4d48b1aa8433a1375bf476032ad6`)
Карточка объявления (квартира, товар, блюдо без рейтинга). Ширина 358, FILL. Варианты `Layout=<L>`:

| Layout | ID | key | Размер |
|---|---|---|---|
| Card | 44:60 | c564ec5d64d31c68b12d5d801477381bf91bc7ea | фото 358×200, высота ~338 |
| Row | 44:73 | d7b305372ccb2c6908c9ac11752075d00a7c1f4a | миниатюра 88×88, высота ~114–130 |

Свойства: `Price#44:0`, `Title#44:3`, `Address#44:6` (TEXT); `Show tag#44:9`, `Show favorite#44:12` (BOOLEAN, true); `Favorite#44:15` INSTANCE_SWAP (по умолчанию Heart 24:638; для «добавлено» передай `44:59`). Слои: `photo` (внутри `photo-icon`), `price-row` (`price`, `icon-favorite`), `title`, `address`, `tag` (Tag Neutral, подпись `tag > label`). Фото-заглушка: настоящее фото кладут заливкой слоя `photo`.

### SegmentedControl (set 60:57, key `8f258174d55c9adc2c6b1ade5e306e46dbb240d0`)
Переключатель 2-3 режимов, 358×40, фон surface/muted, активный сегмент surface/card с рамкой border/default. Варианты `Active=1|2|3` (ID 60:36, 60:43, 60:50). Свойства: `Label 1#60:0`, `Label 2#60:4`, `Label 3#60:8` (TEXT), `Show 3#60:12` (BOOLEAN; false = два сегмента). Растягивать FILL. Смена активного: `inst.setProperties({ Active: '2' })`. Какой вариант инстанцировать: 2 сегмента = 60:36 (`Active=1`, `Show 3=false`), 3 сегмента = 60:43 (`Active=2`) или 60:50 (`Active=3`); для другого активного сегмента меняй `Active`.

### Stepper (set 60:78, key `ecbd4686c57315185b1cf944c2871a5aae193831`)
Счётчик «− N +», 358×56: подпись слева, кнопки 44 справа. `State=Default` (60:58) / `State=Min` (60:68, минус неактивен). Свойства `Title#60:16`, `Value#60:19` (TEXT). Значение (слой `value`, hug с минимальной шириной 32) может быть длиннее одной цифры («22,5 °C» растягивает кнопки, подпись слева сжимается). Для температуры, процентов и единиц так и пиши: одной строкой, без переноса. Значение меняет экран сам, состояние Min ставит при значении на нижней границе (`inst.setProperties({ State: 'Min' })`).

### StepRow (set 82:64, key `29b7b6e9bc103b4367e89027310bb531a9ad95f1`)
Шаг статуса или процесса с соединительной линией, 358×64: слева круг 24 и вертикальная линия, справа Title и Subtitle. Варианты `State=Done` (82:41, key `70fb23ea7692845cae9c06ec854eb7155d186ea2`: круг accent/default с галочкой, линия accent/default), `State=Current` (82:50, key `287de7483a66603c3d0aa5e4060bce118df0837a`: круг accent/subtle с рамкой accent/default, подпись text/link), `State=Todo` (82:57, key `46829db7e51b5ab15d762ee732aa57eff343b9d6`: пустой круг с рамкой border/strong, текст text/disabled, линия border/default). Свойства `Title#82:0`, `Subtitle#82:4` (TEXT), `Show line#82:8` (BOOLEAN; false у последнего шага). Ставить колонкой без зазора (gap space/0), каждая FILL: линии соединяются. Подпись в Subtitle задавай всегда (пустую строку замени пробелом).

### ChatBubble (set 90:50, key `bf14c7b1e23d94b3e38157caeead39364803a942`)
Пузырь сообщения, 358 в ширину, высота HUG. `Direction=In` (90:42, key `ca985386f1e83cd0b077c42071d4bf188d032495`: слева, surface/muted, текст text/primary) | `Direction=Out` (90:46, key `c141fa73c2cd6c675219241bb507710fda8457a0`: справа, accent/default, текст text/on-accent). Пузырь hug с радиусом 16, текст переносится на 246 px. Свойства `Text#90:0`, `Time#90:3` (TEXT), `Show time#90:6` (BOOLEAN). Колонка auto-layout с gap space/8, каждый экземпляр FILL по ширине (высота сама растёт).

### NewsCard (set 100:70, key `c5a922d459048d9fed1c388b6daa6c606e178efc`)
Карточка новости или статьи, 358 в ширину, высота HUG. `Layout=Card` (100:54, key `88def9c116afe08e74b58175aca1ab54c5b8d1ff`: обложка-заглушка 180 сверху, ~318 в высоту) | `Layout=Row` (100:62, key `a655f75167931f175368b08152d169ece00d4874`: текст слева, миниатюра 88 справа, ~138 в высоту). Иерархия как в новостях: категория Caption text/link, заголовок Heading/H3, источник и время Caption text/secondary. Свойства `Category#100:0`, `Title#100:3`, `Meta#100:6` (TEXT). Заголовок до ~40 знаков в Card, до ~36 в Row (две строки). Закладку «сохранено» поверх не ставят: рядом или в Header используй Bookmark Filled.

### MessageInput (component 96:42, key `050480bb941d123082d4ec836aa9daeaa5676941`)
Поле ввода сообщения 358×48: Input (слой `input`, Text/Default без подписи и подсказки, FILL) и круг `send` 48 accent/default с иконкой Arrow Up (text/on-accent). Единый компонент без свойств: текст меняй слоем `value` внутри `input` (в Default это серый плейсхолдер «Введите текст», для набранного текста сделай слой цветом text/primary переменной `1:40`). Ставь внизу экрана строкой FILL над TabBar или у нижнего края вместо TabBar.

### PhotoTile (set 96:63, key `7b2ee0a0ac5ca57d67c5a0c29c4b5d9ac647f2be`)
Плитка фото 104×104. `Kind=Add` (96:53, key `4d21a9f647bad45879c5a088e66e036fa43f45a7`: штриховая рамка border/strong, «+» и подпись `label` «Фото») | `Kind=Filled` (96:57, key `ccff14dd42591e58efa17b6b229f4fed93adbfe2`: заглушка surface/muted с иконкой Image и круглой кнопкой удалить `remove` в углу). Ряд плиток: HORIZONTAL gap space/8 (в 358 влезает три).

### Checkbox (set 69:79, key `c67ff1d9fb2da66c60e993870e5c12676e523f90`)
Круглый чекбокс 24×24. `State=Off` (69:75, key `21e688ad33ed77ae426a871753e8a04ef555bfa6`: заливка surface/card, рамка border/strong), `State=On` (69:76, key `69882e7561144d24c25008d7f9fa6e4e275f5151`: заливка accent/default, белая галочка). Свойств нет, переключай `inst.setProperties({ State: 'On' })`. Зона касания 44 достигается отступами строки-контейнера.

### ProgressBar (component 50:809, key `5140c9be5a84b5d1b299ba931456bcaec9c824ac`)
Линейный индикатор 358×8: трек surface/muted, заливка accent/default, radius/full. Auto-layout, заливка = слой `fill` (FILL), по умолчанию 50%. Доля: `setBar(bar, pct)` из prelude.js (слои `fill` и `rest`, layoutGrow = pct и 100−pct; старый padding-приём не используется). Размер слоёв в экземпляре не меняется (ограничение API), layoutGrow меняется.

### Option (set 50:823, key `75ab09798247d251c9331a556eb6751c4037589e`)
Вариант ответа квиза или выбор одного из списка. 358×56, radius/12, подпись Body/M. Свойства: `Label#50:2` TEXT, `Show icon#161:1` BOOLEAN + `Icon#161:6` INSTANCE_SWAP (иконка слева), `Show description#161:11` BOOLEAN + `Description#161:16` TEXT (вторая строка Caption); при пояснении высота растёт до ~64. Для плана, способа оплаты, периодичности. Варианты `State=<S>`:

| State | ID | key | Вид |
|---|---|---|---|
| Default | 50:811 | 9d321035370162d3c81b0205131b97d5d969a966 | карточка, рамка border/strong 1 |
| Selected | 50:813 | ceb1cfb311458338c29058c0f22a258103407dc3 | accent/subtle, рамка accent 2, текст text/link |
| Correct | 50:815 | c489d30fb9bd49ce6e5f8e124d609e4104d9e896 | зелёный, справа Check Circle |
| Wrong | 50:819 | 8330d707a44c969504354be9e9b3b95da563a701 | красный, справа Close Circle |

Растягивать FILL. Вариант меняют заменой экземпляра: `inst.swapComponent(opt.children.find(c => c.name === 'State=Correct'))`.

### PlanCard (set 50:857, key `9931e799e4626ec4fbcccf79268fb3c6c6ddf80a`)
Тариф подписки. 358×80, radius/16. Свойства: `Title#50:22`, `Price#50:25`, `Period#50:28` (TEXT), `Show badge#50:31` (BOOLEAN, true). Варианты `State=<S>`:

| State | ID | key |
|---|---|---|
| Default | 50:841 | 20a2fae9cc5836156231a159f97acf2bb3247997 |
| Selected | 50:849 | 10f79b53278d1afc42f6a7f6bf7f733b1a6a2101 |

Слои: `left` (`title`, `badge` = Tag Success), `right` (`price` H3, `period` Caption). Текст бейджа: `inst.findOne(n => n.name === 'badge').setProperties({'Label#3:80': 'Выгода 40%'})`; цвет бейджа `badge.swapComponent(<Tag variant>)`.

### Switch (set 18:37, key `5f635ce15c2d7e7ac1ac44bc62a9cec643186230`)
44×24. Варианты `State=Off` (`18:33`, key `de4628999abeb127126be136f5e5d68312d4a6b0`), `State=On` (`18:35`, key `ffbebb72c16dbcc8fe895c566ee5bfb9c0201326`). Обычно внутри ListRow, отдельно ставят справа в строке-контейнере.

### Divider (component 18:38, key `751201d7e7bf964a7d6e899aa75ad30330755398`)
358×1, цвет border/default. Между строками ListRow. Растягивать FILL.

### TabBar (set 4:91, key `78ef66b33fef5233ad2f0b0d353427cd1c3c0214`)
390×64. Вариант `Active=<X>`. Всегда 4 вкладки (`Active=Home|Search|Messages|Profile` = вкладки 1–4, названия служебные). Подписи и иконки можно переопределить: слои `tab-Home|Search|Messages|Profile` > `label` (TEXT, `.characters`) и `icon` (`swapComponent`).

| Active | ID | key |
|---|---|---|
| Home | 4:23 | 0e4d4556a796e18696648d89fcab3658d92910c8 |
| Search | 4:40 | 3fe6ecefb99730417c351de02ba295cf3fda1d2d |
| Messages | 4:57 | 28c8188a9853d83aa7adc698c497a076e6a3ade5 |
| Profile | 4:74 | b16d6ecea2fb18ea2b09e29613d0f678f924164b |

## Расширенные компоненты (страница Extended, 140:2, с v1.22.0)

Берутся хелпером `mkExt(parent, 'Имя', { v, props, texts, fill })` из `prelude.js` (имена ниже = ключи карты `EXT`). Для набора вариантов `v` это имя варианта (например `'Stars=3'`). Текстовые свойства (`props`) правят подписи, `texts` правит слой по имени, если свойства нет. Все цвета, радиусы и отступы привязаны к переменным, Dark работает. Узлы импортируются только в файле `udpcHLKVTTYt66l2tiW2AU`.

| Имя | ID | key | Варианты и свойства |
|---|---|---|---|
| RatingStars | 142:9144 | e215ea0f0de630647aa38538bc45d7d1aeccd286 | `Stars=0..5` |
| Rating | 142:9145 | 3100c454803425a5d972f0c22f636c53297f0b16 | `Value`, `Count` (звезда, оценка, число отзывов в строку) |
| StatTile | 142:9150 | fe301a96a46b7f1e1c6ef9d787bd493b2151a9e7 | 175 (две в ряд, FILL): `Label`, `Value`, `Trend`, `Show trend`, `Show icon` + `Icon` (иконка справа сверху, подпись не длиннее ~16 знаков) |
| RadioRow | 142:9167 | 72b1f7b3c86dde83a8711837ed99db8e70ec7dc7 | `State=Off/On` (настоящий радио-кружок), `Label`, `Subtitle`, `Show subtitle` |
| Tabs | 142:9189 | 36b803ced4d66d037f755dfc396f50c8787f6026 | `Active=1..3`, `Label 1..3`, `Show 3` (вкладки с подчёркиванием, не SegmentedControl) |
| ReviewCard | 142:9190 | 84759006211925b9d5683ea856aabd7fdb032e25 | `Name`, `Date`, `Text`; звёзды = вложенный RatingStars (меняй `Stars`), инициалы в слое `initials` |
| BalanceCard | 144:44 | c79e6d7376b517ea9618a2985ebdc020475445e5 | `Label`, `Amount`, `Subtitle`, `Show subtitle` |
| BankCard | 144:48 | 2e98284146e7ed6a96f806316f0ecbbf0023075f | 358×200: `Brand`, `Number`, `Holder`, `Expires` |
| Banner | 144:81 | 82f66ed6b8fe7fdccccc830024c6df134b4cb40d | `Variant=Info/Success/Warning/Error`, `Title`, `Text`, `Show text` |
| Toast | 144:82 | 8586ef992dd315061e4a9909ff3a6ea28ac3fbee | `Text`, `Action`, `Show action`, `Show icon` |
| Dialog | 144:87 | 409727b66576703d03c141696d6657743b45e788 | 326, кнопки-экземпляры `btn-confirm` и `btn-cancel` |
| Scrim | 144:97 | 02583b24de1f0adb99943f9817fa9863273c5290 | 390×844, text/primary 50% (под Dialog и BottomSheet) |
| BottomSheet | 144:98 | 9c560fb74e919ec86c7f345a74e0926c5f804740 | 390, слой `content`, кнопка `btn-primary`, `Title`, `Show button` |
| Badge | 145:62 | 66e0d24245b3ec510677b552abaa12875ec6053e | `Tone=Accent/Error/Neutral`, текст в слое `count` |
| FAB | 145:63 | 308b9a1488aca591599c7678e988b708f4e32b86 | оранжевая CTA 56, `Icon` (INSTANCE_SWAP, по умолчанию Plus) |
| PageDots | 145:78 | 34f1e3ea13a76074d92b217dfd57f794d5eb0ebf | `Active=1..3` |
| StepIndicator | 145:99 | 444df641d165d1891b4a7a4d64cb4ed131171be7 | `Step=1..4` |
| DividerLabel | 145:100 | 008a8134aaa0e8bd278a6f1540880e1be3888d7c | `Label` («или», «сегодня») |
| AvatarStack | 145:104 | 28d0ce1cac9ab9a0c6ddb6f2dc1b0295431c3222 | три Avatar S и «+N»: `More` |
| Tooltip | 145:113 | bacdbfba259af9f1714bc257e156b0e592709caa | `Text` (без стрелки) |
| SkeletonLine / SkeletonBlock / SkeletonCircle | 145:115 / 145:116 / 145:117 | 730a18de14ee00a5117e983853fe34b96ca639e6 / c8360d576fc9f1058843007d152fa37eaff9e64c / b1ed214b1ae558fae4d78b937653bf19197cc074 | заглушка загрузки |
| ProgressRing | 145:137 | 14e02cb2e46bda5c97ea29cb470d0b08bb8e15b2 | 64×64, любое значение и размер через `setRing(ring, pct, size)` (prelude.js); подпись обновляется сама |
| Slider | 145:158 | 24d554258b09a7b80905f0eb034b512ab2a590a0 | любая ширина (FILL в контейнере), значение через `setSlider(sl, ширина, процент)` (prelude.js, работает через layoutGrow слоёв `fill` и `rest`); подписи и значения рядом собирай текстом |
| DayCell | 146:72 | dad659f77ae9d7c61debdcd0fe537c2a659defa6 | `State=Default/Today/Selected/Disabled` |
| CalendarMonth | 146:73 | bea7b6ddc1bfd68e681f9e10d69e8402b21c3db4 | 358, 42 ячейки DayCell `day-1..42` по позиции, `Month`, `Show 6th week`; любой месяц через `setCalendar` (prelude.js); DayCell State: `Default/Today/Selected/Disabled/RangeStart/RangeMid/RangeEnd` |
| WeekStrip | 156:15249 | 03b9fe25744d70ba29682eeda821c87ecc44490f | 358×64, 7 колонок `col-N` (подпись `wd` + DayCell `day-N`), для записи «на неделю» |
| CourseCard | 158:15505 | 0fcc57347bcf298845b2333aaef484058a6addc8 | 358×266, обложка-заглушка 120, `Title`, `Meta` («12 уроков · 3 ч»), `Progress label`, `Show progress` (ProgressBar `bar` внутри); для курса, программы, урока |
| LogoBlock | 156:15244 | 6b6c08d14639121e44b4e11205644dd44fe9c3f9 | 358×220, `Mark` (буква в круге accent), `Name`, `Tagline`; для входа и онбординга |
| Key | 146:171 | 9176919ca91097227f2c8981142c6f4eb520755d | `Type=Digit/Back/Empty` |
| Keypad | 146:172 | 630eb0bbd5ecfa0d73a49b6fcd8a2686ea49edaf | 358, 3×4 из Key (PIN, код, сумма) |
| OtpCell | 146:207 | cbaa5efe540b821d1820c23f952ff7142c97ce3c | `State=Empty/Active/Filled`, цифра в слое `digit` |
| MapPlaceholder | 146:208 | 1be51b892c01f6c69e3859d001a61e2df7d9259a | 358×200 с Map Pin; реальной карты нет, скажи об этом |
| Accordion | 146:224 | 9cd0351fe58354251636525a2823cfbc4ff2564a | `State=Closed/Open`, `Title`, `Body` |
| TextArea | 146:240 | faff07eb3e69aca6c68450ae37a05ab4655d0510 | `State=Default/Focus/Error`, `Label`, `Placeholder`, `Hint` (358×120) |
| ButtonDanger | 146:249 | e9c4af1ae30ea49532eb7799ff6006fe2083b6df | `State=Default/Disabled`, `Size=L/M`, `Label` (красная, не главная кнопка экрана) |
| BarChart | 148:108 | 941d863e942fe66d02f71fd0712ea0c9c4d25c2a | 7 столбцов, высоту меняй у слоёв `bar`, подписи `label` |
| AchievementTile | 148:144 | d202e732afe3d7a8e344237df2aa116440a32357 | `State=Unlocked/Locked`, `Title`, `Caption` |
| ActionRow | 148:145 | e8ca0107e7ebc5686cc5a0abeedff6056a2a4da9 | лайк, комментарии, поделиться: `Likes`, `Comments` |
| PostCard | 148:157 | b0a61ef66051b777b75d803c7e1be91336276179 | `Name`, `Date`, `Text`, `Show image` |
| VideoPlayer | 148:182 | 051ac783d6b835c6927a5c2a379a5144f249afbd | 358×200 заглушка, `Duration` |
| PriceBlock | 148:189 | 104971b08c3dcb05dadd7533b736cbb0a8d521fe | `Price`, `Old price`, `Show old price` |
| HeaderLarge | 148:192 | c80893d5713dbe8135790132c408ce87465f7c03 | H1 + подпись + действие: `Title`, `Subtitle`, `Show subtitle`, `Show action` |
| SearchFilters | 148:198 | 47c77b44484e5017c3d4924b5c15da5375d06e00 | поле поиска + кнопка фильтров, `Placeholder` |
| ChipIcon | 148:214 | 46597795d5b5644046527b168de890ecb6eddefb | `State=Default/Selected`, иконка в слое `icon` |
| SummaryRow | 148:221 | 346f764229442150c95fe43b6507610f9c801519 | `Type=Normal/Total/Discount` (Discount: значение text/success, для скидки и промокода), `Label`, `Value` (подпись задавай явно) |
| Countdown | 148:222 | 3699c0e08e72fff31c10f9cb4c651f0cdad1d698 | ячейки чч:мин:сек с разделителями «:», числа в слоях `value`; `Show days` (BOOLEAN, ключ `Show days#164:0`) добавляет ячейку «дн» слева, тогда в `texts.value` четыре значения |
| CartRow | 148:234 | c0c2ce0efd0530afa315bd4c9a4904aa03224600 | фото 64, `Title`, `Price`, слой `qty` = QtyControl |
| QtyControl | 148:397 | 6dc1ce6c2ba12bfbeef1395280bc2c5c8b35673f | компактный − 1 +, `Value` |
| AmountDisplay | 151:2450 | 7e2e4e491247b98643417d7248af303160936978 | крупная сумма (Display) по центру: `Label`, `Amount`, `Hint`, `Show hint` (перевод, пополнение, оплата) |
| PinField | 151:2479 | 5fdb7ee0f537a310e24a8b9c073dbadd574cc134 | PIN точками `Filled=0..4` (цифры не показывает) |
| TimerText | 151:2480 | 3560d86fdfa483dd948eb4074000c9206387ba6b | текстовый таймер мм:сс: `Label`, `Time` («Отправить повторно через 0:42»); Countdown это чч:мин:сек |
| KeypadDecimal | 151:2483 | c245d3eedbbbf63b8e81978dfdc6c8de30ae480e | Keypad с запятой слева от нуля (ввод суммы) |
| IconButton | 151:2527 | 1a90ce05691e7d90056d9f2cf2b10e597ec529d9 | круглая кнопка 56 с подписью: `Tone=Default/Accent/Danger`, `Label`, иконку меняй swapComponent у слоя `icon` |
| ToastSuccess / ToastError | 151:2528 / 151:2533 | 0c0485a485b91f894d2234ce323f896a19a0f78c / ab768326c1204ad8dd7020304352e6df08920523 | Toast на фоне success / error (свойства как у Toast) |
| AvatarXL | 152:161 | a5b00126eabd881b7ef19b30657635b58e15f2b6 | аватар 96: `Initials` (Avatar S/M/L: 32/48/64) |
| CommentRow | 152:163 | f1b71e95f9b4b4ffd19cf3a4b1af282ec5c21f21 | комментарий 358: `Name`, `Time`, `Text`, `Likes`; слой `icon-like` меняй на Heart Filled 44:59 |
| ProfileHeader | 152:177 | cc2f34c90a6d4afbe2a82e4493c6c46761a187c7 | аватар 96, имя, ник, тег: `Name`, `Handle`; подпись тега `tag > label` |
| Composer | 152:184 | 543bd4a8e9f290a8ced0586915c0cbb8440f886c | поле «Что нового?» над лентой: `Placeholder` |
| SpecialistCard | 152:191 | c50da4ee2a3961d9d7edbcaafe4523c1ed24c57b | врач, мастер, тренер: `Name`, `Specialty`, `Rating`, `Price` (TutorCard остаётся для репетитора) |
| CheckboxRow | 152:213 | 60741f921b31e70d534f6ebf69e634688ad69b48 | чекбокс со строкой: `State=Off/On`, `Label` |
| InputPrefix | 152:214 | 77f314360aa0620f1372cc4ed0cf443334e433b8 | поле с префиксом (+7, ₸): `Label`, `Prefix`, `Value` |
| BottomSheetActions | 152:219 | 96007ed1dea8a5fd65d51d4a0714fe332236becb | шторка с тремя действиями: `Title`, `Action 1..3`, иконки в слоях `icon` (swapComponent) |
| ButtonDangerOutline | 153:178 | a7c22d5f83f265165bcb40c2c0fed4a34fa1fe08 | красный контур `State=Default/Disabled`, `Size=L/M`, `Label` (рядом с CTA вместо ButtonDanger) |
| PhotoPlaceholder | 153:187 | 3acbf63918a50d9664a5e33197a4002a9793a16b | заглушка фото 175×175 с иконкой Image (resize свободно) |
| ProductCard | 153:220 | 318c63b98c86dd502a1673fa03fe5e6d9bb64559 | `Layout=Grid` (175, две в ряд) / `Row` (358, фото 96): `Title`, `Subtitle`, `Price`, `Old price`, `Discount`, `Show old price`, `Show discount`, `Show favorite`; избранное: swap `icon-favorite` на 44:59 |
| PromoRow | 153:223 | b765a7d9c74fa23f7597421c250a173faec60bc6 | поле «Промокод» + кнопка «Применить» (`Placeholder`) |
| GroupHeader | 164:18629 | 46e0c07de8c0f6edc614a5bcbc571b7d36628d16 | заголовок группы списка 358×36: `Title` («Сегодня»), `Sum` («−1 240 ₸»), `Show sum` |
| SliderField | 164:18632 | 3019f167dd30b23b477ce81edecbf298b5560bed | подпись + значение + Slider (слой `slider`, значение `setSlider(sl, sl.width, pct)`): `Label`, `Value` |
| TicketCard | 164:18641 | 13d6ff2f78a7778502130f7375789076ea17c0e6 | билет/пропуск 358×326 с QR-заглушкой 160 (слой `qr`, это не настоящий код, скажи об этом): `Title`, `Subtitle`, `Date`, `Code` |
| Quote | 172:243 | 367112633d64eecaa139f9dc67f3db3ffd9b23c1 | 358×44: цитата с акцентной полосой слева. `Text`, `Author`, `Show author` |
| EventCard | 172:248 | 8defcbdfc51e46d3731a8d10902adeffc6769115 | 358×306: обложка 160 (заглушка с иконкой Ticket), `Title`, `Date`, `Place`, `Price` |
| JobCard | 172:257 | 9ae1ae0f83e3f27845a1252026d9ff2cff2f8f7c | 358×126: инициалы компании, `Initials`, `Title`, `Company`, `Salary`, `Show tag` (слой `tag` = Tag Neutral, текст: `tag.setProperties({'Label#3:80': '…'})`) |
| ExerciseRow | 172:270 | 92eb2897e32b8bb6b9153d69bb2e32bda780dc6c | 358×66: номер в круге, `Index`, `Title`, `Detail`, `Value`, `Show value` (тренировка, чек-лист, шаги рецепта) |
| BigTimer | 172:277 | d72a644a5029e1a26db774eb4b1c46ea6679229d | 358×80: время Display 48 по центру, `Time`, `Label`, `Show label` (таймер отдыха, обратный отсчёт) |
| BottomBar | 172:280 | 1e178c4f5465c5cf9a60556eedebf01caed4cf8f | 390×81: нижняя панель с кнопкой Primary L (слой `btn-primary`, для записи и оплаты замени на CTA); ставь вместо TabBar на экранах вакансии, события, оформления |
| TrackRow | 179:212 | c1f1b5474b907dcdb4c6213b904e5456b495e821 | 358×70: обложка 44, `title`, `artist`, `duration`, меню «…»; `Title`, `Artist`, `Duration`, `Show duration`, `Show more` |
| MiniPlayer | 179:223 | 289fe4f02d11e64f24a28af63d60749598af87d2 | 358×70 над TabBar: обложка, `Title`, `Artist`, Pause и Next (слои `btn-play`, `btn-next`, иконка меняется swapComponent) |
| PlayerControls | 179:236 | 51c525e5825df81609e80c1ca9a972c344cdd831 | 358×64: лайк, назад, Play 64 (accent), вперёд, очередь; слои `btn-like`, `btn-prev`, `btn-play`, `btn-next`, `btn-queue` |
| RideCard | 179:252 | 71f82dca2f845dedabbeb8cfdf59e31f3028c988 | 358×70 тариф/вариант: иконка, `Title`, `Detail`, `Price`, `Selected` (accent-рамка) |
| ReceiptRow | 179:261 | 4edcc25a90e985165934ba74dd055cacec6462f8 | 358×90 история поездок и заказов: `Date`, `Route`, `Status`, `Price` |
| StoryItem | 179:267 | 5a9c9b4fc9adbfe20fe44f4f8e07832fd17d0490 | 72×92 кольцо accent 64 с инициалами: `Name`, `Initials`, `Seen` (серое кольцо). Ряд из 5 собирай в кадре `scroll stories`
| LessonRow | 183:241 | 4ae52b2ffde93feb10230a3b8eab3733a5156dab | set ≈358×64: `State=Done/Current/Locked` (галочка / Play / замок), `Title`, `Meta`, `Duration`, `Show duration` |
| CertificateRow | 183:242 | 5854be305ec2f4449a4f20f2369655fa1b5475bd | ≈358×70: иконка в подложке, `Title`, `Detail`, скачать справа (`Show download`) |
| PayButton | 183:252 | 00343bc57b4043558f057c8984fd342879b3465d | 358×52 Apple Pay / Google Pay (чёрная в Light, светлая в Dark): `Label` |
| AmenityItem | 183:254 | 873cdee74eaaa88f49f9ae02e6b2b60d0f147dca | 80×80 плитка-удобство: иконка 24 + `Label`; иконку меняй swapComponent слоя `icon` |
| FilterButton | 183:259 | 8f50d1072f79b2b6dbffe60c301acc291444d152 | 48×48 кнопка фильтров со счётчиком: `Count`, `Show count` |
| DateRange | 183:264 | cf48871961cda35fa9b049c077043c28b982c0d2 | ≈358×64 диапазон дат: `Start label`, `Start`, `End label`, `End` |
| PhotoCarousel | 183:275 | 9718733e62ccbe360c6bda596d7e44363b822b38 | 358×220 заглушка фото с точками и счётчиком: `Counter`, `Show counter`, `Show dots` |
| CardForm | 183:286 | ed0ae389617511610c5629511574366b64f72331 | 358×144: номер, срок, CVC: `Number`, `Expiry`, `CVC` |

Заметки: цвет иконки внутри компонента (звезда, сердце) меняй как обычно (перекрась и обводку, и заливку; у Star Filled есть и то и другое). Свойство текста у набора перекрывает тексты вариантов: для SummaryRow `Total` подпись и сумму ставь явно после создания. Stepper (60:78) 358 шириной в строку корзины не годится: для неё QtyControl.

Заметки v1.22.0:
- SummaryRow, Countdown, CartRow, ReviewCard, PostCard, CommentRow, SpecialistCard: подписи ставь через `props` (`{ Label: 'Товары', Value: '12 500 ₸' }`), иначе остаётся текст-заглушка; `mkExt` без props и texts у них выдаёт ошибку. Countdown: `texts: { value: ['00', '15', '42'] }` (массив по порядку слоёв).
- Высоты (px): StatTile 114, ReviewCard 150 (174 при трёх строках), Accordion Closed 58 / Open 86–106, TextArea 164, Banner 88 по умолчанию (68 с коротким Text), RadioRow ~74 с подзаголовком (`Show subtitle=false` короче), Input 76 без подсказки, CalendarMonth 346, QtyControl 32, CartRow 90, BalanceCard 116, BankCard 200, ProductCard Grid 259 / Row 96, CommentRow 84, SpecialistCard 114, AmountDisplay 132 (112 при `Show hint=false`), BottomSheetActions 264.
- CalendarMonth: любой месяц через `setCalendar(cal, { year, month, selected, today, disabledBefore })`, он ставит подписи, State и `Show 6th week`; лишние ячейки невидимы (`opacity 0`). Высота 346 (5 недель) или 398 (6 недель). TimePicker нет: слоты это Chip.
- CartRow уже с рамкой и отступами: ставь прямо в контент, не в панель. Название обрезается примерно на 18 символах, сокращай.
- HeaderLarge без боковых полей: клади в контейнер с padding 16 и ставь FILL; слой действия называется `action`.
- TabBar: бейдж включается свойствами `Badge Home`, `Badge Search`, `Badge Messages`, `Badge Profile`; число правь у слоя `badge` в нужной вкладке (см. «Заметки v1.23.0»).
- ButtonDanger в Dark теперь красный (`button/danger`, `button/on-danger`), не бледно-розовый; Scrim использует `overlay/scrim` (всегда тёмный).
- Иконки медицины с v1.23.0 в категории Health (Pill, Syringe, Thermometer, Stethoscope, Pulse) плюс Medical Cross; StepIndicator без подписей шагов (подписи Caption рядом).

Заметки v1.23.0 (раунд 24):
- ListRow: свойства `Show meta` (правая колонка: время `Time` Caption secondary и Badge), `Show badge`. Число бейджа: `row.findOne(n => n.name === 'badge').setProperties({ [propKey(bd, 'Count')]: '3' })`. Для чата ставь `Show value=false`, `Show meta=true`.
- TabBar: булевы `Badge Home/Search/Messages/Profile` (по умолчанию выключены). Число: `tab.findOne(n => n.name === 'badge')` внутри `tab-Messages`, свойство `Count`.
- ProfileHeader теперь с AvatarXL (инициалы 36 px). Инициалы меняй `texts: { initials: 'ГБ' }` в `mkExt`; то же для SpecialistCard и AvatarStack (`initials` по порядку массивом).
- Dialog: подписи двух кнопок `texts: { label: ['Удалить', 'Отмена'] }` (первая подпись у Primary, вторая у Secondary).
- BarChart: высота столбца `bar.resize(bar.width, h)` у слоя `bar` в `col-N` (максимум 120, минимума нет; без resize остаётся дефолт).
- ProductCard: бейдж скидки теперь `status/error-bg` с текстом `status/error` (читается в Light и Dark).
- MessageInput: текст в `input`, меняй `msg.findOne(n => n.name === 'value').characters`.

Заметки v1.28.0 (раунд 28):
- Новые компоненты: Quote, EventCard, JobCard, ExerciseRow, BigTimer, BottomBar (таблица выше, `mkExt` знает их имена). Иконки Dumbbell и Footsteps.
- Календарь и выбор даты уже есть: `CalendarMonth` + `setCalendar`, `WeekStrip` + `setWeek`; ряд времени = Chip. Сборка собственного пикера не нужна. Select только показывает значение.
- ID переменных и узлов выглядят одинаково (`1:40`). Переменную читай `figma.variables.getVariableByIdAsync('VariableID:1:40')`, а `getNodeByIdAsync` на ней падает с «unsupported type VARIABLE».
- Упавший вызов `use_figma` откатывает все свои изменения: повтори его целиком после исправления.
- Новый узел сначала `appendChild`, потом тексты и `layoutSizing*` (иначе «Cannot set … before appendChild»). Перед `await` не забывай `await` у `getNodeByIdAsync`.
- Имена свойств смотри так: `Object.keys(inst.componentProperties)`; примеры: AchievementTile `Title`/`Caption`, Header `Show action 2`, SectionHeader `Show action` (по умолчанию включено: без действия выключи, иначе торчит «Все»).
- `mkHeader` ставит одно действие; второе: `hdr` свойство `Show action 2` и `swapComponent` слоя `icon-action-2`.
- RadioRow уже с рамкой и фоном: в панель со ListRow не клади (двойная рамка), ставь отдельным блоком.
- ProgressRing в колонке центрируй обёрткой: `const w = frame(HORIZONTAL, fill=[]); w.primaryAxisAlignItems='CENTER'; w.appendChild(ring)`.
- BarChart это заглушка: высоту столбца задаёт `resize`, но значения округляются; для данных с точностью нужен свой график, скажи об этом пользователю.
- Статусы отклика, заказа, записи: Tag Neutral = отправлен, Primary = просмотрен или в работе, Warning = интервью или ожидание, Success = принят, Error = отказ.
- Сортировка = Chip или SegmentedControl; размер текста A−/A+ = SegmentedControl из трёх Aa; сохранённое = иконка Bookmark Filled в Header, поверх NewsCard значок не ставят.
- Цитата = Quote; ряд чипов шире 358: кадр с именем `scroll…` и `clipsContent` (audit.js такой кадр не ругает).
- Для «Назад → Закрыть» см. SKILL.md «Чего в системе нет» (слой `icon-back`, `swapComponent` на Close 1:120).
- audit.js принимает несколько ID: `const IDS = ['id1','id2']`; проверка `textClip` ловит подпись внутри экземпляра, которая вылезла за родителя (раньше такое видели только глазами).

Заметки v1.27.0 (раунд 27: такси, короткое видео, зоо, ресторан; оценки 7–8):
- VideoPlayer: фон теперь `overlay/scrim` (в Dark чёрный, а не белый), кнопка и время белые в обеих темах.
- Имена свойств: ReviewCard `Name`, `Date`, `Text`; SpecialistCard `Name`, `Specialty`, `Rating`, `Price`; CommentRow `Name`, `Time`, `Text`, `Likes`. Инициалы аватара не свойство, а слой `initials` внутри (в `mkExt`: `texts: { initials: 'ДК' }`, иначе во всех строках останется «ИП» или «АБ»).
- Ряд плиток одной высоты (StatTile и т. п.): ряду `layoutMode='HORIZONTAL'`, каждой плитке `layoutSizingHorizontal='FILL'` и `layoutSizingVertical='FILL'`, иначе высота HUG разная.
- Значения StatTile держи до 6 символов («128K», «2,4M»): audit.js обрезку текста внутри экземпляров не ловит, смотри скриншот. Ряд чипов: сумма ширин ≤ 358 (4 длинных чипа не влезут: короткие подписи или `mkWrap`).
- Нет отдельных компонентов, берёшь так: звёзды = RatingStars; вкладки разделов профиля = SegmentedControl; слоты времени = ряд Chip (`Selected`, `Disabled`); таймлайн = StepRow; шторка = панель + Scrim; «Откуда / Куда» = два Input + кнопка IconButton с Swap Vertical.
- WeekStrip сам не заполнится: после вставки вызови `setWeek(strip, [9..15], { selectedIdx, todayIdx })`.
- Своя тестовая страница: `const pg = figma.createPage(); pg.name = 'TEST-…'; await figma.setCurrentPageAsync(pg);`. Правило «собирай на sandbox» действует, если пользователь не назвал другую страницу.
- Бюджет высоты: ProfileHeader 236 и сетка 2×3 по 150 забирают почти всё (788 без TabBar, 724 с ним): плитки видео 110, максимум 2 блюда или 3 тарифа рядом с картой.
- 5 иконок: Paw, Banknote, Coin, Crown, Steering Wheel (всего 118).

Заметки v1.26.0 (раунд 26):
- Новые свойства: Tag `Show icon` + `Icon` (иконка слева, цвет по варианту); Stepper `Subtitle` + `Show subtitle`; ListingCard `Meta` + `Show meta` (рейтинг, время доставки; слой `meta` под `address`); Option: расстояние между подписью и описанием привязано к space/4.
- ProgressBar: доля через `setBar` (fill/rest), см. описание компонента. Header: gap слотов привязан к переменным space.
- Новые компоненты: GroupHeader, SliderField, TicketCard (QR-заглушка). 14 иконок (всего 113). SummaryRow `Type=Discount`, Countdown `Show days`.

Заметки v1.25.0: Header со вторым действием (закладка + «поделиться»), Option с иконкой и пояснением, 8 новых иконок, Primitives скрыт от публикации, у всех переменных и компонентов есть описания. Контраст пар текст/фон проверен (все ≥ 4.5:1, кроме status/error на status/error-bg 4.4: для текста бери text/error).

Заметки v1.24.0 (раунд 25):
- Высоты (px): TutorCard 146, ProfileHeader 236, AchievementTile 142, ProgressRing 64 (масштабируется), TimerText 223×20, ActionRow 326×20 (было 100: исправлено), CourseCard 266, Banner 88 по умолчанию, PriceBlock 186×36.
- Диапазон дат: `setCalendar(cal, { year, month, range: [20, 22] })` ставит RangeStart, RangeMid, RangeEnd (середина серой полосой). Заезд и выезд подписывай над календарём отдельно.
- ProgressRing: `setRing(ring, 62, 120)`: процент, размер (при размере от 96 подпись Heading/H2). Для результата теста или цели дня бери размер 96–140.
- Slider: растягивается; в панель с padding ставь `slider.layoutSizingHorizontal = 'FILL'` и вызывай `setSlider(sl, sl.width, процент)`. Размер вложенных кадров в экземпляре менять нельзя (resize не сработает): так же не пытайся ресайзить `fill` в ProgressBar, у него только готовые варианты.
- ListRow: `mkRow(parent, { title, subtitle, time: '12:40', badge: 3 })` включает правую колонку (время и счётчик). Цвет круга иконки по смыслу (ошибка, успех, предупреждение): `setLeadTone(row, 'error' | 'success' | 'warning')`.
- Пружина (`mkSpring`) тоже считается в бюджет высоты: +itemSpacing контейнера (16). Если аудит `budget` ругается на 16 px, убери пружину или сократи контент.
- Экран без главной кнопки допустим (дашборд, лента, профиль): `primaryCount` 0 нормально; больше одной Primary нельзя.
- PriceBlock: `Show old price` по умолчанию включён, выключай, если скидки нет.
- Header: с v1.25.0 два действия справа (`Show action 2`, `Show action 2#161:0`); закладка и «поделиться» вместе ставятся в Header.
- Нет в системе (используй ближайшее и скажи об этом): галерея-карусель фото, поле карты (номер, срок, CVC), Apple/Google Pay, Range-слайдер цены, тайл устройства умного дома, циферблат термостата, ввод звёзд рейтинга, компонент цитаты и byline статьи, мини-плеер, scrubber с временем.

## Экраны-образцы (страница Key screens, 390×844)

| Экран | Light | Dark |
|---|---|---|
| Login | 5:63 | 6:174 |
| Home | 5:99 | 6:183 |
| Tutor profile | 5:192 | 6:196 |
| Booking | 5:226 | 6:213 |

Тёмная версия = клон экрана + `frame.setExplicitVariableModeForCollection(themeCollection, '1:2')`.

Заметки v1.29.0 (раунд 29):
- Новые компоненты: TrackRow, MiniPlayer, PlayerControls, RideCard, ReceiptRow, StoryItem (таблица выше, `mkExt` знает их имена). Иконки Shuffle (`Actions/Shuffle`) и Disc (`Content/Disc`).
- ListRow имеет свойства `Show meta`, `Show badge`, `Time`; PostCard уже содержит ActionRow, второй не добавляй.
- Scrim поставлен как ABSOLUTE: кладёшь в экран и растягиваешь; чипы: в 358 влезают 4, пятый переноси или делай ряд `scroll chips`.
- Подписи вкладок TabBar задавай названиями разделов своего продукта (mkTabBar принимает label).
- CTA и Primary: CTA только на экране, где спишутся деньги или создастся запись. Header + BottomBar занимают по высоте 707 из 844 (сверяй бюджет высоты перед сборкой).
- SummaryRow Discount: текст `label` и `value` теперь привязан к свойствам Label и Value, меняй их через setProperties.
- ProductCard Grid: зазор между двумя карточками 8. `mkHeader` не ставит `Show action 2`, включай свойство вручную.
- `textClip` в audit.js проверяет подписи в экземплярах; внутри кадров `scroll…` переполнение теперь не считается ошибкой. `titleWrap`: title ListRow/CartRow/CommentRow в две строки.

Заметки v1.30.0 (раунд 30):
- Новые компоненты: LessonRow, CertificateRow, PayButton, AmenityItem, FilterButton, DateRange, PhotoCarousel, CardForm (таблица выше, `mkExt` знает их имена; у LessonRow вариант задавай `v: 'Done'`).
- BottomBar не имеет своих свойств: кнопка это вложенный экземпляр в слое `btn-primary`: найди его `bar.findOne(n => n.name === 'btn-primary')` и меняй `Type` на нём (`setProp(btn, 'Type', 'CTA')`, `setProp` из prelude).
- Banner: `Variant=Info/Success/Warning/Error`. SliderField: без `setSlider(sl, w, pct)` ползунок стоит на 0, всегда вызывай.
- PromoRow: кнопка «Применить» это Primary; рядом с CTA оплаты это вторая синяя кнопка, audit покажет `primaryCount` 2: допустимо, если CTA главная на экране.
- `createInstance()` на COMPONENT_SET падает: бери `set.defaultVariant.createInstance()` или вариант из `set.children` (`mkExt` делает это сам).
- Бюджет высоты считай с gap между блоками и Divider (1 px): Header 56 + Divider + контент + BottomBar 81 + gap.
- `mkTabBar` всегда принимает ровно 4 вкладки.
- Контраст Dark замерен: text/link на accent/subtle 5.53:1 (норма AA 4.5): инициалы Avatar читаются, токены не менять.
- Нет в системе после v1.30.0: настоящих фото и аватаров-фото (картинку клади заливкой), карты с маршрутом, выбора цвета (swatch), графика трат, пикера гостей с возрастом детей.
