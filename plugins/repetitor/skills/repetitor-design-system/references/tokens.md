# Токены (v2.0.0, «Пластилин 2.0»)

> В хелперы `V` и `style` из `snippets.md` можно передавать полные ID (`VariableID:1:48`, `S:…,`) или короткие (`1:48`).

Коллекции: Primitives (скрыта) → Theme (`VariableCollectionId:1:39`, режимы Light `1:1`, Dark `1:2`) + Spacing, Radius, Size.
Привязывать только **Theme, Spacing, Radius, Size**. Коллекции `Concept · …` это архив концептов, не трогать.
Привязка: `getVariableByIdAsync(id)` → `setBoundVariableForPaint(paint, 'color', v)`; числа: `node.setBoundVariable('paddingLeft', v)`.

## Характер
Мягкий «пластилин»: лавандовый фон, белые карточки без обводок с мягкой фиолетовой тенью, крупные скругления, фиолетовый акцент, у каждого репетитора свой цвет плитки (pink → mint → blue → yellow по кругу), жёлтый бейдж серии. Чёрного в выбранных состояниях нет: выбранное = светло-фиолетовое.

## Theme (цвет)

| Имя | ID | Light | Dark | Когда брать |
|---|---|---|---|---|
| text/primary | VariableID:1:40 | #2A2140 | #F4EEFF | основной текст |
| text/secondary | VariableID:1:41 | #6E6487 | #B3A8C8 | подписи, вторичный текст, невыбранные сегменты |
| text/disabled | VariableID:1:42 | #B3A8C8 | #6E6487 | неактивное, плейсхолдер |
| text/on-accent | VariableID:1:43 | #FFFFFF | #1A1527 | текст на фиолетовой кнопке Primary |
| text/on-cta | VariableID:1:44 | #FFFFFF | #1A1527 | текст на CTA (белый в Light, тёмный в Dark) |
| text/link | VariableID:1:45 | #6243E6 | #B9A8FF | ссылки, Secondary/Text кнопки, активная вкладка, акцентное число |
| text/success | VariableID:24:599 | #1E8A63 | #62CFAE | положительные суммы, успех в тексте |
| text/warning | VariableID:24:600 | #8A5A00 | #FFC255 | предупреждение в тексте, звезда рейтинга |
| text/error | VariableID:1:46 | #C93338 | #FF6B6F | текст ошибки |
| text/on-tile | VariableID:244:6 | #2A2140 | #1A1527 | текст и иконки на цветной плитке и streak |
| surface/page | VariableID:1:47 | #F7F1FF | #1A1527 | фон экрана (лавандовый) |
| surface/card | VariableID:1:48 | #FFFFFF | #251F35 | карточки, поля, шапка, таббар |
| surface/muted | VariableID:1:49 | #EDE3FF | #302842 | неактивные поля, нейтральный тег, заглушка фото |
| surface/raised | VariableID:244:19 | #EDE3FF | #302842 | приподнятый блок внутри карточки |
| border/default | VariableID:1:50 | #E2D9F2 | #3A3050 | разделители (у карточек обводки нет, есть тень) |
| border/strong | VariableID:1:51 | #B3A8C8 | #6E6487 | граница поля ввода |
| accent/default | VariableID:1:52 | #7B5CFF | #9B85FF | Primary кнопка, главный акцент |
| accent/hover | VariableID:1:53 | #6243E6 | #B9A8FF | наведение |
| accent/pressed | VariableID:1:54 | #4B2FD6 | #CFC2FF | нажатие |
| accent/subtle | VariableID:1:55 | #E4DBFF | #3F3557 | светло-фиолетовый фон: Secondary, выбранный тег |
| accent/subtle-hover | VariableID:1:56 | #D6CAFF | #4A3F66 | наведение на subtle |
| cta/default | VariableID:1:57 | #7B5CFF | #9B85FF | CTA записи и оплаты (тот же фиолетовый, крупнее и с тенью) |
| cta/hover | VariableID:2:8 | #6243E6 | #B9A8FF | CTA при наведении и нажатии |
| focus/ring | VariableID:1:58 | #9B85FF | #B9A8FF | рамка поля в фокусе |
| status/error | VariableID:1:59 | #E5484D | #FF6B6F | рамка поля с ошибкой |
| status/error-bg | VariableID:1:60 | #FFE8EA | #3A1F2A | фон тега «ошибка» |
| status/success | VariableID:1:61 | #2BAE7E | #62CFAE | текст тега «успех» |
| status/success-bg | VariableID:1:62 | #DDF7EE | #1E3A33 | фон тега «успех» |
| status/warning | VariableID:1:63 | #B7791F | #FFC255 | текст тега «ожидает» |
| status/warning-bg | VariableID:1:64 | #FFF0D1 | #3A3020 | фон тега «ожидает» |
| state/disabled-bg | VariableID:1:65 | #EDE3FF | #302842 | фон неактивной кнопки |
| overlay/scrim | VariableID:153:175 | #2A2140 40% | #000000 65% | затемнение Scrim |
| button/danger | VariableID:153:176 | #E5484D | #FF6B6F | заливка ButtonDanger |
| button/on-danger | VariableID:153:177 | #FFFFFF | #1A1527 | текст на ButtonDanger |
| tile/pink | VariableID:244:2 | #FF9FB2 | #FF8FA5 | плитка/аватар репетитора 1 |
| tile/mint | VariableID:244:3 | #7FDCC4 | #66CFB3 | плитка/аватар репетитора 2 |
| tile/blue | VariableID:244:4 | #8EC9FF | #7ABDF7 | плитка/аватар репетитора 3 |
| tile/yellow | VariableID:244:5 | #FFC86B | #FFC255 | плитка/аватар репетитора 4 |
| streak/bg | VariableID:244:7 | #FFC86B | #FFC255 | бейдж «N дней подряд» |
| chip/on | VariableID:244:8 | #E4DBFF | #9B85FF | выбранный чип (без чёрного) |
| chip/on-text | VariableID:244:9 | #4B2FD6 | #1A1527 | текст выбранного чипа |
| chip/off | VariableID:244:10 | #FFFFFF | #3F3557 | невыбранный чип (тень Raised, без обводки) |
| chip/off-text | VariableID:244:11 | #2A2140 | #F4EEFF | текст невыбранного чипа |
| seg/track | VariableID:244:12 | #FFFFFF | #302842 | дорожка SegmentedControl |
| seg/on | VariableID:244:13 | #BBA6FF | #9B85FF | выбранный сегмент |
| seg/on-text | VariableID:244:14 | #2E1A99 | #1A1527 | текст выбранного сегмента |
| bubble/in | VariableID:244:15 | #FFFFFF | #3A3050 | входящее сообщение |
| bubble/ai | VariableID:244:16 | #DCD2FF | #B9A8FF | сообщение AI-репетитора |
| pill/bg | VariableID:244:17 | #FFFFFF | #F4EEFF | плашка-пилюля на цветном фоне |
| pill/text | VariableID:244:18 | #2A2140 | #1A1527 | текст пилюли |
| effect/shadow | VariableID:244:20 | #7B5CFF 20% | #000000 50% | цвет теней (в эффект-стилях) |

## Spacing (scope GAP, сетка 4 px)

space/0 `18:2`, space/4 `1:67`, space/8 `1:68`, space/12 `1:69`, space/16 `1:70`, space/24 `1:71`, space/32 `1:72`, space/48 `1:73`, space/64 `1:74`.
Поля экрана 16, зазор между блоками 16, внутри группы 8, иконка–текст 8.

## Radius (scope CORNER_RADIUS)

| Имя | ID | px | Где |
|---|---|---|---|
| radius/sm | VariableID:1:76 | 16 | кнопки, поля, мелкие плашки, миниатюры |
| radius/md | VariableID:1:77 | 24 | карточки, пузыри чата (хвост 8), панели |
| radius/lg | VariableID:1:78 | 32 | крупные карточки, BottomSheet, Dialog |
| radius/xl | VariableID:244:21 | 36 | плавающий TabBar, hero-блок |
| radius/2xl | VariableID:244:22 | 56 | декоративные крупные плитки |
| radius/full | VariableID:1:79 | 999 | чипы, сегменты, теги, аватары, Switch, streak |

## Size (scope WIDTH_HEIGHT)

size/control-m `1:81` = 48 (кнопка M), size/control-l `1:82` = 60 (кнопка L, CTA), size/touch `1:83` = 44, size/icon `1:84` = 24.

## Тени (effect styles)

| Стиль | ID | Где |
|---|---|---|
| Shadow/Card | S:c7086f7fe78471bed782a54f4ae5a4cd8e66c4db, | карточки (TutorCard, ListingCard, панели) |
| Shadow/Raised | S:02deeb58a7831b81fbf4c7c0be5bbe7982beca9a, | кнопки Primary/CTA, чипы, пузыри, дорожка сегментов, streak |
| Shadow/Float | S:8a704d16ec6456fe38623f24350d8e28f4554a66, | плавающий TabBar, FAB, BottomSheet |

Применять: `await node.setEffectStyleIdAsync(id)`. Обводки на карточках не ставить: глубину даёт тень.

## Текстовые стили (Rubik для заголовков, Nunito для текста)

Применять: `await node.setTextStyleIdAsync(id)`. Перед записью текста загрузить шрифты: `Rubik Bold`, `Nunito Regular`, `Nunito SemiBold`, `Nunito Bold`, `Nunito ExtraBold` (без пробела: «SemiBold», «ExtraBold»).

| Стиль | Шрифт | Размер / интерлиньяж % | ID | Где |
|---|---|---|---|---|
| Display | Rubik Bold | 44 / 110 | S:5a63fcc2454020f927b6ed85f858cedfb405e175, | обложка |
| Heading/H1 | Rubik Bold | 32 / 115 | S:32797a5d5eb17300effce210b66b98a8da6cff26, | крупная цифра, заголовок экрана |
| Heading/H2 | Rubik Bold | 26 / 120 | S:73c28f2846d0da992258847e35b923c3e788a478, | имя в профиле, название объекта |
| Heading/H3 | Rubik Bold | 20 / 125 | S:d69f13725166d9362ee4a135bbcf9fc678cf7082, | заголовок блока, шапка, имя в карточке |
| Body/M | Nunito Regular | 16 / 145 | S:f11b85b6f3ae996da89c9c76db0b436fe091adb3, | основной текст |
| Body/M Strong | Nunito Bold | 16 / 145 | S:6fbcd83713e41b834b53a6ef716305df4f4149a9, | выделение в тексте, цена |
| Body/S | Nunito Regular | 14 / 140 | S:c869f6819c6a89f1efadc800c60c043e51dac393, | вторичный текст, значения полей |
| Label/L | Nunito ExtraBold | 16 / 130 | S:a898e6648af56a8852b74670a143d228b1306cbe, | кнопки L и CTA |
| Label/M | Nunito ExtraBold | 14 / 130 | S:b9d13252941f9b32b2e283de3f3229d3fe75929f, | кнопки M, чипы, теги, подписи полей |
| Caption | Nunito SemiBold | 12 / 130 | S:1084f84be16124808abaf3281bd8102cd8518cd7, | подсказки, время, мелкие данные |
