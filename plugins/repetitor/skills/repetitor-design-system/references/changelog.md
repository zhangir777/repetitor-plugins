# Changelog

## 3.3.33 — 2026-12-10, флоу 362:2, прогоны p35/p36
- Образец «Flow · полный» 362:2 пересобран: секция 459:4042, 10 рядов, 48 прямых стрелок; SKILL.md «Образцы» ведёт туда.
- Оригинал udpc очищен от прогонов; прогоны и «История прогонов» в рабочей копии ymCG.
- arrows.md, snippets.md: проверено 10.12.2026 на 362:2 и p30–p36.
- По отчёту p36 («Привычки», другой продукт): brainstorm п.7 — сущности своего продукта; arrows.md — короткий H1/H2 без FILL (ложный decoUnderText); keys.md — Tab bar подпись активной вкладки («Уроки» → foreignText), Onboarding art — все 8 демо-строк.

## 3.3.32 — прогон p34 (пробный ЕНТ)
- SKILL.md: правило аудита detachedLook описано (блок, которого нет в ДС, называть по роли, не обходить переименованием).
- section.js mkSection: на пустой странице секция встаёт в x=0, а не в x=400.
- Проверено: после pairAll запасной цвет Light-клона Figma пересчитывает сама (staleColor 0), правка не нужна.

## 3.3.31 — проверки FigJam и секции (прогон p33)
- audit.js: текст на плашке pill тоже проверяется (подсказка pillTx).
- flow-rules п.11: проверка пересечений берёт только стрелки между рядами (внутри ряда ELBOWED давали ложные находки); после сдвига узла растяни секцию ряда.
- flow-rules п.12: planKey обязателен (из whoami); скриншот всей доски nodeId '0:1'.
- Подписи стрелок: в FigJam до 11 знаков, в секции Figma до ~16 (arrows.md, SKILL.md брейншторма).
- SKILL.md: правила копии файла списком; перед mkSection проверь, нет ли уже секции с этим именем.

## 3.3.30 — run p32 (жалоба и возврат)
- keys.md: Empty state also needs layoutSizingVertical='HUG' in a vertical body; Menu row retext key without '…'.
- section.js: clarified connector label font comment.
- backlog: run p32 gaps.

## 3.3.29
- snippets: Text field Ошибка пример с 'Иконка': 'Mail' (Alert слева давал двойную иконку) + пояснение.
- keys: Progress card: читать bar.width только после того, как карточка получила итоговую ширину (FILL).
- backlog: Run p31.

## 3.3.28
Run p30 (вывод заработка): Stat card — значение ≤8 символов; Booking tutor — инициалы «АК» нужно заменять; backlog p30.

## 3.3.27
Ран p29 (анкета и проверка репетитора): аудит чистый. keys.md: у Tutor hero инициалы «АК» зашиты, менять через retext. SKILL.md: figma-generate-design в skillNames только метка. backlog: File upload, иконки Camera/Video/Upload/MapPin.

## 3.3.26
- prelude: деко-круги mkScreen по умолчанию в углу статус-бара и в левом отступе (не под заголовком и не в нижней зоне текста).
- keys.md: Secure note и Empty state — иконка фиксирована.
- backlog: раздел «Run p28 (расписание репетитора)».

## 3.3.25
- audit.js: textOnTint also checks icon instances on accent2..5 tiles (vectors in text/muted vanish in Dark; p27 had 20).
- flow-rules.md: example arrow labels shortened to ≤10 chars to match the rule.
- SKILL.md: pass create_session's sessionId to every call; note tab default null in mkFlowScreen vs 'Главная' in mkScreen.
- backlog: run p27 (настройки) DS gaps.

## 3.3.24
- keys.md: Filter sheet только для репетиторов, иначе шит из Chip/Switch/Link/Button.
- arrows.md: развилка на 3+ ветки (дальние ряды с колонки 0 + «Когда:» + Note); длинный H2 = HEIGHT + FILL.
- SKILL.md: пропуск get_libraries/search_design_system важнее figma-generate-design.
- brief-template: конкурентов можно больше 3. backlog: гэпы прогона p26.

## 3.3.23
- p25 «Поддержка»: Feature tile Серия — только число 1–3 знака; Composer всегда в body; setProperties сохраняет перезаписанные тексты; flow-rules п.11: «пересекает» → сдвиг X ряда или порядок строк; backlog p24/p25.

## 3.3.22 — 2026-12-10

- section.js: mkFlowScreen принимает deco и передаёт в mkScreen (Light копирует его из Dark); SKILL.md упоминает оба.
- flow-rules.md правило 3: в ромбе каждое слово до 9 знаков вместе с «?» — ромб 200 px, длиннее рвётся посередине (p24 «Подтвердил?»).
- README: два файла Figma — оригинал (только чтение) и рабочая копия.

## 3.3.21 — 2026-12-10

- keys.md: Bottom bar — третий текст 'за 60 минут' тоже retext; Balance card — Значение короткое (≤8 знаков), иначе упирается в кнопку (p22 «Абонемент»).
- repetitor-product-brainstorm: подпись перехода = действие человека его словами, 1–2 слова, ≤11 знаков; если поиск даёт только редирект-ссылки — ссылка на справку с пометкой «по выдаче поиска», без выдуманных фактов.
- repetitor-design-system/SKILL.md: уточнён размер прелюдии (~19 KB, лимит вызова 50 000 знаков — вставляй как есть).

## 3.3.20 — 2026-12-10

- audit.js: новый ключ `twoPrimary` — больше одной Primary-кнопки на экране; кнопки под Scrim не считаются (на p21: B3 с диалогом не срабатывает, ложных нет).
- SKILL.md: совет к `decoUnderText` — сначала HUG рамке текста (FILL даёт ложное срабатывание), потом двигать круг; правило «после каждой пачки экранов пиши лог» (на p21 второй агент продолжил с места).
- arrows.md (правило 9): ветка в далёкий ряд даёт стрелку-лестницу 5–7 тыс. px — ставь ряд ветки ближе.

## 3.3.19 — 2026-12-10

- Уточнение к 3.3.18: в FigJam p20 была одна ошибка — стрелка «Новый юзер? → нет» к G1 пересекала стрелку F2 → «Повтор ввода»; старая проверка видела только стрелки через узлы.
- flow-rules.md (правило 11): проверка дополнена поиском пересечений стрелка × стрелка (на p20: 1 настоящая находка, ложных нет); совет — ставить ряд-ветку прямо под родителя.

## 3.3.18 — 2026-12-10

- По прогону agy p20 (реферальная программа): 36 экранов, основной аудит 0; FigJam и раскладка чистые.
- audit.js: новый ключ `decoUnderText` — деко-круг под текстом без непрозрачной карточки (на p20 нашёл 8 мест в B2/C1).
- prelude.js: круги `mkScreen` по умолчанию дальше от контента: `[200,290,-110]` (не лезет под H2) и `[120,-70,700]` (не под строками списка).
- SKILL.md: шаги `get_libraries` / `search_design_system` из figma-generate-design пропускать, ключи уже в prelude.js и keys.md.

## 3.3.17 — 2026-12-10

- По прогону agy p19 (групповые уроки): 42 экрана, аудит 0 (перепроверено), экраны и FigJam чистые.
- audit.js: `overflow` ловит и текст body, ушедший под Tab bar (или за низ экрана); на p19 ложных срабатываний 0.
- prelude.js: `mkScreen(p, { deco })` — позиции деко-кругов задаются, `[]` убирает их.
- flow-rules: проверка пересечений не падает на стрелке без подписи; сначала двигать узел-цель, потом перегенерировать.
- backlog: Run p19.

## 3.3.16 — 2026-12-10

- По прогону agy p18 (кабинет родителя): 42 экрана, аудит 0 (перепроверено), экраны чистые; в FigJam подписи по 13 знаков касаются узлов.
- flow-rules: подпись стрелки не длиннее 10-11 знаков.
- keys.md: Next lesson через `mk(...,{'Когда','Урок'})` без суффиксов; Profile row — инициалы только retext.
- SKILL.md: совет `enableBase64Response` перенесён в основной раздел.
- backlog: Run p18.

## 3.3.15 — 2026-12-10

- По прогону agy p17 (отзывы и рейтинг): 48 экранов, аудит 0 (перепроверено), экраны и FigJam чистые.
- keys.md: Rating Оценка=0 показывает 5 жёлтых звёзд — для «нет оценки» текст или opacity 0.3; Header Раздел — встроенный «+» не скрыть, брать Вид=Назад + H2.
- README: путь для агента только с MCP (своя страница в общей копии) вместо обязательного Duplicate.
- backlog: Run p17.

## 3.3.14 — 2026-12-10

- По прогону agy p16 (избранное и сравнение): 32 экрана, аудит 0, экраны чистые; в FigJam подписи налезали на узлы.
- flow-rules.md: подпись стрелки 1-2 слова, до 15 знаков; стрелка в финальный овал без подписи.
- keys.md: Avatar на мятном фоне — заливка pill; в Tutor hero есть своё сердечко; у Toast нет кнопки действия.
- SKILL.md: агент только с MCP работает на своей новой странице общей копии; скриншот через enableBase64Response без shell.
- backlog: Run p16.

## 3.3.13 — 2026-12-10

- По прогону agy p15 (расписание и календарь): 44 экрана, аудит агента 0, FigJam без пересечений.
- audit.js: проверка выхода текста за край экрана теперь и внутри инстансов (раньше инстансы пропускались) — нашла 6 случаев в Secure note.
- keys.md: Next lesson — строку урока и метку времени задают свойства Урок/Когда, не retext; Secure note — длинный текст переносить (FILL + HEIGHT); колонка Notes в таблицах Schedule и Profile.
- backlog: Run p15.

## 3.3.12 — 2026-12-10

- По прогону agy p14 (уведомления): аудит 0, 36 экранов; в FigJam длинные прямые резали чужие узлы, подписи ложились на узлы.
- flow-rules.md: в ряд входит одна стрелка от родителя, прочие входы — овалом-входом в ряду; подписи до 3 слов; скрипт проверки пересечений.
- audit.js: в issues не было ключа overflow (проверка падала с TypeError).
- keys.md: Next lesson — инициалы аватара тоже retext; Segmented — активен всегда 1-й пункт, иначе Chips.

## 3.3.11 — 2026-12-10

- По прогону agy p13 (профиль и настройки): аудит 0, 52 экрана; остались демо-тексты в Next lesson (B4).
- flow-rules.md: ряд-потомок ставится по текущему x родителя (раньше брался старый x до сдвига родителя).
- audit.js: новая проверка overflow — текст выходит за правый край экрана 390 (поле 19 px).
- keys.md: Next lesson — retext и строки «Математика · Айгерим Касымова».
- section.js / SKILL.md: Inter Medium грузится только для подписи стрелки-коннектора.

## 3.3.10 — 2026-12-10

- По прогону agy p12 (оплата и подписка): аудит 0 по всем категориям, 52 экрана, демо-тексты заменены.
- keys.md: OTP cell — текст только у «Заполнена», 6 ячеек не влезают; Order summary — все 9 текстов, '2 500 ₸' дважды (retext по индексу).
- SKILL.md: страницу брать по id из createPage, не по имени (в p12 было две страницы с одним именем).
- backlog: List row, иконки Trash/Receipt/Download, код на 6 цифр, обрезка текста в ромбе FigJam.

## 3.3.9 — 2026-12-10

- По прогону agy p11 (домашние задания): аудит 0 по всем категориям, 32 экрана без наложений.
- keys.md: полные тексты по умолчанию у Lesson card (оба вида), Booking details (4-й ряд 'Оплачено' / '2 500 ₸')
  и Review card (инициалы 'ДС', оценка '5.0'), чтобы агент заменял все и не оставлял чужие строки.
- keys.md: поле времени Lesson card 64 px — до 5 знаков ('10/10').
- audit.js: проверка detachedLook не срабатывает на экраны 390 (только на карточки/кнопки уже экрана).
- backlog: вложение с удалением, плеер голосового ответа, бейдж статуса ДЗ, иконка Upload.

## 3.3.8 — 2026-12-10

- По прогону agy p10 (поиск с фильтрами): аудит 0 по всем категориям.
- keys.md и SKILL.md: заголовок ряда Heading L шириной 805 (пара Dark+Light), как в section.js, а не 390.
- flow-rules.md: если у узла несколько рядов-веток, последний стоит под ним, ранние сдвинуты вправо на 320,
  чтобы прямая стрелка к нижнему ряду не шла поверх соседнего (проверено на доске p10).
- backlog: Segmented, Bottom sheet сортировки, Radio row, иконки MapPin, ArrowUpDown, Trash.

## 3.3.7 — 2026-12-09

- По прогону agy p9 (онбординг ученика): аудит 0. keys.md: тексты Segmented «Пунктов=3»; аватар Profile row —
  FRAME `avatar` (`row.avatar` в JS нет), то же в SKILL.md.
- flow-rules.md: ряд-ветка в FigJam встаёт под свой узел-родитель, а не под левый край (нет длинных диагоналей).
- Шапки всех справочных файлов показывают версию плагина (агент путался в v3.1.0/v3.2.0/v3.3.x).
- backlog: иконка Pin (локация) нужна в онбординге.

## 3.3.6 — 2026-12-09

- По прогону agy p8 (оплата урока): Tutor card в Dark была чёрной. `paint()` в prelude берёт запасной цвет из
  `resolveForConsumer(node)`, а не чёрный; новая проверка аудита `staleColor`.
- keys.md: тексты по умолчанию Feature tile и Mini stat; авто-высота Message и Empty state для длинного текста;
  рецепт заливки Progress card по проценту (FILL + paddingRight трека).
- section.js: заголовок ряда шириной пары Dark+Light (805), `under` только для последнего шага ряда.

## 3.3.5 — 2026-12-09

- По прогону agy p7 (чат с репетитором): тексты по умолчанию у Chat row и Message для каждого варианта в keys.md.
- Правило иконок: нет подходящей — нейтральная Plus или без иконки, пробел в отчёт и backlog (не Eye вместо камеры).
- flow-rules: после переноса рядов стрелки между рядами — STRAIGHT; правило 11 про `fileKey` и `planKey` из `whoami`.
- backlog: Bottom sheet, иконки Camera / Image / Paperclip, вложение в Composer.

## 3.3.4 — 2026-12-09

- По прогону agy p6 (отзыв об уроке): поле комментария в рецепте — Text field (не Input); у Rating только Оценка=0/4/5.
- Text field: тексты по умолчанию для каждого Состояния в keys.md; рецепт Ошибки больше не меняет несуществующий текст.
- arrows.md: правило 8 — не больше 2 стрелок из экрана в другие ряды.
- flow-rules: в примере старт внутри ряда A (правило 10). README: section.js, audit.js только для проверки, полный список файлов.
- backlog: Rating 1–3, компонент вложения.

## 3.3.3 — 2026-12-09

- По прогону agy (перенос и отмена урока): Text field — иконка Message (Edit в наборе нет).
- Dialog: тексты обоих видов для retext, 2 кнопки — вложенные Button, `setProperties({ 'Текст#265:0': … })`.
- Menu row (Значение=Нет: «Помощь») и Empty state (Нет сети: «Нет соединения») — тексты по умолчанию.

## 3.3.2 — 2026-12-09

- Рецепты в snippets.md на `mkFlowScreen` / `pairAll` (без старых `mkStep` / `pairUp`); audit — ROOT = секция.
- flow-rules: правило 10 — все узлы внутри рядов, после `generate_diagram` ряды ставятся друг под другом скриптом.
- Имя скилла диаграмм: `figma-generate-diagram` (в Claude Code `figma:figma-generate-diagram`).

## 3.3.1 — 2026-12-09

- Каждый агент работает в своей копии (Duplicate) общей копии ymCGzNIv2iPPZLbW5AxVhi; оригинал не трогать.
- Исправлено по прогону agy (оплата урока): Payment option Нет — тексты «Apple Pay» / «Быстро, без ввода карты»;
  `link()` сам вызывает `loadDS()`; номера шагов в справочниках брейншторма; шапка snippets про `mkFlowScreen`; README: 37 иконок.

## 3.3.0 — 2026-12-09

- Брейншторм: обязательный шаг «Ресёрч конкурентов» (3+ сервиса, таблица экранов и состояний, ссылки в брифе),
  полный флоу вместо одного счастливого пути; в шаблоне брифа раздел «Ресёрч». Без интерактива идёт дальше,
  если ответы даны в задаче.
- Работа в копии файла Figma (Duplicate): `prelude.js` находит текстовые стили и Shadow/Card по имени.
- Исправлено по прогону agy: деко-круги mkScreen с прозрачностью слоя; Toast свои тексты по Тип; audit не
  считает ошибкой заливку SECTION; иконок 37; системные стрелки подписаны исходом.

## 3.2.0 — 2026-12-09

- Урок 8: новый скилл `repetitor-product-brainstorm` (брейншторм → бриф по шаблону + схема FigJam, правила схемы).
- Флоу теперь одна Figma section на раздел «<Раздел> — флоу»: `references/section.js` (`mkSection`, `lane`,
  `mkFlowScreen`, `pairAll`, `link`, `fit`). Ряды сверху вниз, экраны слева направо, Dark слева + Light x+415,
  шаг колонки 1100, ряд = экран + 600, подписи Heading M над экраном, заметки Note под ним.
- Стрелки: только копии коннектора 436:3 (STRAIGHT, 4 px, наконечник на конце, accent), привязаны к экранам;
  ветка RIGHT через промежуток колонок, следующий ряд DOWN с `under`. Правила в `references/arrows.md`.
- Служебные компоненты Heading 435:12, Note 435:13, Arrow 436:3 на странице `_service` (keys.md).
- `flow.js` (доска) оставлен как старый формат. Проверено: страница «Флоу · по уроку», секция 438:6.

## 3.1.0 — 2026-12-06

- Правки 06.12: `tint(card, i)` в prelude и правило чередования цветов карточек; аудит `sameTint`, `foreignText`;
  Error banner под заголовком; на чужом продукте retext всех демо-текстов. Аватары строк списка чередуются;
  текст на акцентной заливке только `onT`, аудит `textOnTint`.

- +11 компонентов (всего 62): Text field, Password field, Link, Checkbox, Or divider, Resend code,
  Password strength, Rating (страница 266:2); Toast, Dialog, Notification row (277:230).
- +11 иконок (всего 37): Mail, Alert, CheckCircle, Key, Shield, Eye, EyeOff, Check, Close, Rotate, Timer.
- Menu row: новое свойство «Иконка» (instance swap).
- `pairUp` вместо `darkCopy`: Light и Dark экраны парами на одной доске, как в примерах преподавателя.
- Новые доски: вход и восстановление пароля 346:1422, профиль, уведомления, отмена урока и отзыв 353:1966.
- snippets.md: рецепты входа и ошибок, профиля с Toast, уведомлений, Dialog, отзыва.
- Файл почищен: удалены архив старых досок, концепты и 12 наборов цветов концептов; образцы в SKILL.md
  теперь Key screens 1:105 и полный флоу 362:2 (54 пары Dark|Light). Набор цветов называется «Пластилин 2.0».

## 3.0.0 — 2026-12-06
- Компоненты переделаны под «Пластилин 2.0»: 51 компонент на 8 страницах (навигация, кнопки, поля, карточки, расписание, чат, профиль, состояния), 26 иконок, страницы документации.
- keys.md, tokens.md, icons.md обновлены под новые ID и свойства.
- prelude.js: хелперы mk, retext, icon, mkScreen; flow.js: флоу в формате преподавателя (mkBoard, mkRow, mkStep, mkArrow, darkCopy); audit.js: проверка доски.
- SKILL.md и snippets.md переписаны: правила, подводные камни и рецепты проверены на 3 тестовых флоу (страница «Flow examples (v3.0.0)»).

## 2.0.0 — 2026-12-05
- Стиль «Пластилин 2.0»: фиолетовый CTA (белый текст в Light), Rubik Bold (заголовки) + Nunito (текст), радиусы sm 16 / md 24 / lg 32 / xl 36 / 2xl 56.
- Новые токены: tile/*, text/on-tile, streak/bg, chip/*, seg/*, bubble/*, pill/*, surface/raised, effect/shadow; эффект-стили Shadow/Card, Raised, Float (тени вместо рамок).
- Новый компонент StreakBadge (247:155, Extended). TabBar плавающий; выбранные состояния без чёрного.
- tokens.md переписан; prelude.js грузит Rubik/Nunito; SKILL.md: новые правила Пластилин 2.0, правило 6 о цвете текста на CTA.

## 1.32.0 — 2026-12-05
- Режим флоу по умолчанию: новый references/flow.js (mkFlow, mkFlowRow, mkScreen, mkStep, mkArrow, fitFlow). Каждый шаг — пара Dark слева / Light справа, подписи кадров сверху, заметка ⓘ под парой, синие стрелки 4px с подписями (вперёд, назад петлёй, на следующий ряд).
- Вернули 85 расширенных компонентов из _Archive в skill (keys.md, prelude.js EXT, snippets.md): сайты получаются разнообразнее. Правило: в флоу ≥3 разных mkExt.
- Исправлены хэш H3 и ID иконок вкладок.
- Примеры: страница «Flow examples (v1.32.0)» — Курс английского, Фитнес-клуб, Такси (по 5 шагов, аудит чистый).

## 1.31.1 — 2026-11-28
- Проверка перед сдачей: audit.js по 8 экранам Key screens без ошибок; страница sandbox очищена, описания страниц компонентов исправлены, Read me перечисляет все 32 компонента.
- Документация: из keys.md убраны устаревшие заметки про удалённые компоненты; число иконок исправлено на 123.

## 1.31.0 — 2026-11-28
- Чистка системы по заданию (шаг 2: «15–30 компонентов, каждый стоит на экране»): оставлено 32 компонента (Button, ButtonDanger, Input, TextArea, Checkbox, Switch, SegmentedControl, Chip, Tag, Badge, Avatar, TutorCard, ListingCard, ReviewCard, RatingStars, Header, TabBar, ListRow, SectionHeader, Divider, EmptyState, ProgressBar, Option, StepRow, ChatBubble, MessageInput, BottomSheet, Dialog, Toast, CalendarMonth, DayCell, Scrim). Остальные 85 перенесены на страницу `_Archive: не в системе` с префиксом `_` и не публикуются; записи о них убраны из keys.md, SKILL.md и prelude.js.
- Каждый оставшийся компонент на своей странице (шаг 3 задания), страницы Tag & Avatar, Cards & Navigation и Extended удалены.
- Breaking: свойство кнопки `Type` переименовано в `Variant` (`Variant=Primary, State=Default, Size=L`); у Input `Type` остался. audit.js и prelude.js обновлены.

## 1.30.0 — 2026-11-28
- Раунд 30 (банк, клиника, отели, онлайн-курсы; оценки 8, 8, 7, 8): 8 новых компонентов на странице Extended: LessonRow (State=Done/Current/Locked), CertificateRow, PayButton, AmenityItem, FilterButton, DateRange, PhotoCarousel, CardForm.
- Документация: библиотека опубликована (keys.md), правило 11 ссылается на audit.js, ListingCard с рейтингом через Meta, заметки по BottomBar, Banner, SliderField, PromoRow, createInstance на COMPONENT_SET, бюджет высоты, mkTabBar, замер контраста Dark.

## 1.29.0 — 2026-11-28
- Раунд 29 (музыка, такси, магазин, соцсеть; оценки 7, 7, 7, 7): 6 новых компонентов на странице Extended: TrackRow, MiniPlayer, PlayerControls, RideCard, ReceiptRow, StoryItem. Иконки Shuffle и Disc (122 всего).
- Исправление: SummaryRow Discount не менял текст через свойства Label и Value, теперь привязан.
- audit.js: внутри кадров `scroll…` переполнение не считается ошибкой; новый массив `titleWrap` (title строки ListRow/CartRow/CommentRow ушёл на две строки).
- Документация: заметки раунда 29 в keys.md (свойства ListRow, PostCard с ActionRow, Scrim, правило CTA и Primary, бюджет высоты, ProductCard Grid), список «Чего в системе нет» дополнен.

## 1.28.0 — 2026-11-28
- Раунд 28 (вакансии, новости, фитнес, события; оценки 8, 7, 7, 8): 6 новых компонентов на странице Extended (Quote, EventCard, JobCard, ExerciseRow, BigTimer, BottomBar), 2 иконки (Dumbbell, Footsteps; всего 120).
- Исправление: 8 иконок (Wifi, Area, Heart Filled, Sun, Eye Off, Truck, Cart, Key) выходили за рабочую область 20×20, теперь вписаны.
- audit.js: несколько ID за один вызов; проверка `textClip` (подпись внутри экземпляра шире родителя); `small` берёт имя у компонента, а не экземпляра; кадр `scroll…` не считается ошибкой обрезки.
- Документация: противоречие про прокрутку чипов устранено; SectionHeader `Show action` включён по умолчанию; таблица выбора дополнена (календарь, сортировка, цитата, событие, вакансия); ID переменных и узлов; откат упавшего вызова; статусы Tag; RadioRow без панели; список отсутствующего обновлён.

## 1.27.0 — 2026-11-28
- Раунд 27 (такси, короткое видео, зоо, ресторан; оценки 8, 7, 8, 8): 5 иконок (Paw, Banknote, Coin, Crown, Steering Wheel; всего 118).
- Исправление: VideoPlayer в Dark был белым блоком (фон text/primary), теперь `overlay/scrim`.
- Документация: имена свойств ReviewCard, SpecialistCard, CommentRow; инициалы = слой `initials`; ряд плиток одной высоты (FILL по высоте); замены отсутствующих компонентов (RatingStars, SegmentedControl, StepRow); WeekStrip + `setWeek`; своя тестовая страница; исключение mkDish из правила «только Size=L»; напоминание, что Swap Vertical, Car, Flag уже есть.

## 1.26.0 — 2026-11-28
- Раунд 26 (банк, доставка, билеты, каршеринг; оценки 7–8): 14 иконок (Cart, Route, Bike, Timer, Battery Charging, Key, Fuel, Id Card, Coffee, Utensils, Receipt, Percent, Navigate, Music; всего 113).
- Новые компоненты: GroupHeader, SliderField, TicketCard (QR-заглушка). Новые свойства: Tag `Show icon` + `Icon`, Stepper `Subtitle` + `Show subtitle`, ListingCard `Meta` + `Show meta`, Countdown `Show days` и разделители «:», SummaryRow `Type=Discount`.
- Исправления: ProgressBar теперь через слои `fill`/`rest` (`setBar` в prelude.js, padding-приём убран), Header и Option: расстояния привязаны к переменным space.
- Документация: счётчики иконок, второе действие Header, ChipIcon в таблице выбора, TabBar по номеру вкладки. Библиотека опубликована.

## 1.25.0 — 2026-11-28
- Header: второе действие (`Show action 2`). Option: иконка слева и пояснение (`Show icon`, `Icon`, `Show description`, `Description`).
- 8 иконок: Tag, Gift, Briefcase, Truck, Compass, Ticket, Plug, Fan (всего 99).
- Соответствие заданию: Primitives скрыт от публикации, описания и области видимости (scopes) у всех переменных, описания у всех компонентов, проверка контраста Light/Dark.
- Раунд 26 (банк, доставка, билеты, каршеринг) прерван лимитом запросов, переносится.

## 1.24.0 — 2026-11-28
- Раунд 25 (отели, образование, умный дом, новости; оценки 8/8/8/8): CourseCard (новый), иконки Sun, Moon, Snowflake, Shield, Unlock, Sort, List, Gauge, Rotate CW/CCW, Bookmark Plus, Eye Off (всего 91).
- Исправления: ActionRow высотой 20 вместо 100; Slider растягивается и принимает значение (`setSlider`); ProgressRing любой процент и размер (`setRing`); DayCell состояния RangeStart, RangeMid, RangeEnd; StatTile `Show icon` + `Icon`.
- prelude.js: `setRing`, `setSlider`, `setLeadTone`, `mkRow` с `time` и `badge`, `setCalendar({ range })`, EXT с CourseCard, MessageInput, NewsCard. audit.js: заголовки NewsCard не считаются переносом.
- Документация: высоты компонентов, пружина в бюджете высоты, экран без Primary допустим, список того, чего в системе нет (галерея, поле карты, тайл устройства и др.).

## 1.23.0 — 2026-11-28
- Раунд 24 (доставка еды, фитнес, мессенджер, аптека; оценки 8/8/8/8): исправлен бейдж скидки ProductCard (нечитаем в Light), ProfileHeader с AvatarXL (инициалы 36 px вместо 14).
- Новые свойства: ListRow `Show meta`, `Time`, `Show badge` (время и счётчик справа); TabBar `Badge Home/Search/Messages/Profile`; CalendarMonth на любой месяц (42 ячейки, `Show 6th week`).
- Новые компоненты: LogoBlock, WeekStrip. Новые иконки (категория Health): Pill, Syringe, Thermometer, Stethoscope, Pulse (всего 80).
- prelude.js: `setCalendar`, `setWeek`, EXT с LogoBlock и WeekStrip. audit.js: доменные дефолты вынесены в `placeholdersDomain` (не ложное срабатывание).
- Документация: высоты Banner и AmountDisplay, подписи Dialog и инициалы через `texts`, BarChart `bar.resize`, правила ListRow и TabBar с бейджем.

## 1.22.0 — 2026-11-28
- Раунд 23 (маркетплейс, соцсеть, кошелёк, клиника): 19 новых компонентов на странице Extended: AmountDisplay, PinField, TimerText, KeypadDecimal, IconButton, ToastSuccess/ToastError, AvatarXL, CommentRow, ProfileHeader, Composer, SpecialistCard, CheckboxRow, InputPrefix, BottomSheetActions, ButtonDangerOutline, PhotoPlaceholder, ProductCard (Grid/Row), PromoRow.
- Исправления: Scrim в Dark больше не белит экран (переменная overlay/scrim), ButtonDanger в Dark красный (button/danger, button/on-danger).
- prelude.js: propKey находит свойства и без `#`, mkExt даёт имя экземпляру, ошибка для компонентов без props/texts, Countdown принимает массив texts, в EXT 20 новых имён плюс SectionHeader.
- audit.js: «0 ₸» убрано из заглушек, wrapped пропускает body/text/desc, clipped пропускает ABSOLUTE.
- Документация: высоты расширенных компонентов, правило 6 для «Записаться» и Dialog, ограничения CalendarMonth, оверлеи и слоты, подпапка для скриншотов.

## 1.21.0 — 2026-11-28
- Покрытие компонентов: страница Extended (140:2), 47 новых компонентов. Рейтинг и отзывы (RatingStars, Rating, ReviewCard), метрики (StatTile, BarChart, ProgressRing, Slider), формы (RadioRow, TextArea, Accordion, Tabs, SearchFilters, ChipIcon, OtpCell, Keypad, Key), сообщения (Banner, Toast, Tooltip, Dialog, Scrim, BottomSheet, Badge), деньги и заказ (BalanceCard, BankCard, PriceBlock, CartRow, QtyControl, SummaryRow, Countdown), календарь (DayCell, CalendarMonth), навигация (HeaderLarge, FAB, PageDots, StepIndicator, DividerLabel), соцсеть и медиа (PostCard, ActionRow, AvatarStack, VideoPlayer, MapPlaceholder, AchievementTile), загрузка (SkeletonLine, SkeletonBlock, SkeletonCircle), красная кнопка (ButtonDanger).
- prelude.js: `mkExt` и карта `EXT`. keys.md: таблица «Расширенные компоненты». SKILL.md: быстрый старт, ~30 новых строк в таблице выбора, раздел «Чего в системе нет» сокращён.
- Проверка «только ссылка на GitHub» (README) прошла: агент собрал 3 экрана из клона без установки.

## 1.20.0 — 2026-11-28
- Раунд 20 («Фитнес-клуб», 8/10): иконка Star Filled (заливка и обводка text/warning), всего 75; рейтинг = Star Filled. SKILL.md: строка для расписания (дни и время Chip, фильтр SegmentedControl, у ListRow нет «выбрано»).
- Отчёт агента частично повторял уже описанное (текст бейджа PlanCard, служебные имена TabBar, setProgress): оставлено как есть.

## 1.19.0 — 2026-11-28
- Раунд 19 («Доставка еды», 8/10): prelude.js: `mkDish` (карточка блюда или товара с фото-заглушкой, ценой и кнопкой), `mkPanel({ dir: 'HORIZONTAL' })`, пояснение, как получить строки из `mkRows`. SKILL.md: строка для блюда и товара, Option без радио-кружка, ETA и статус = H3, цена в Title у Stepper.

## 1.18.0 — 2026-11-28
- Раунд 18 («Инвестиции», 8/10): mkRow: `valueTone` / `subTone` (success | error) для цветных сумм и процентов. SKILL.md: Tag и value вместе не помещаются, 4 периода = ряд Chip, график это заглушка. snippets.md: рецепт графика-заглушки и итоговой строки.

## 1.17.0 — 2026-11-28
- Раунд 17 («Телемедицина», 8,5/10): prelude.js: `mkIconButton` (круг 56 с иконкой и подписью, tone default | accent | danger) и `TAG` (имена вариантов Tag, `tagV: 'Success'` в mkRow). Иконка Phone Off, всего 74.
- audit.js: «Введите текст» в списке забытых плейсхолдеров. SKILL.md: строка для звонка и видеоконсультации, красная круглая кнопка, пометка про цвет звезды и Header на корневой вкладке. snippets.md: дата и время через Chip. icons.md: подпись у Medical Cross.

## 1.16.0 — 2026-11-28
- Раунд 16 («Умный дом», 8/10): Stepper: значение растёт по ширине (hug, минимум 32), «22,5 °C» больше не переносится. +7 иконок (Lightbulb, Thermometer, Power, Bolt, Droplet, Camera, Tv), всего 73; Spinner не для питания и бойлера.
- prelude.js: mkPanel принимает `gap` (space/4 для плитки статистики). SKILL.md: лимит ListRow с тегом и шевроном (~16 знаков). keys.md: какой вариант SegmentedControl брать для 2 и 3 сегментов.

## 1.15.0 — 2026-11-28
- Раунд 15 («Работа рядом», вакансии, 8/10): prelude.js дополнен mkRows (панель из ListRow с Divider) и mkWrap (ряд тегов и чипов с переносом); в SKILL.md рецепты вакансии (панель с Avatar M, должностью, зарплатой и тегами), панели строк и ряда тегов.
- Лимиты: подзаголовок ListRow при аватаре и теге до ~18 знаков (иначе перенос), смена тега у ListingCard через swapComponent. snippets.md: оговорка про setProgress (заливка зависит от ширины экземпляра).

## 1.14.0 — 2026-11-27
- Раунд 14 («Лента», новости и статьи, 8/10): новый компонент NewsCard (`Layout=Card|Row`, свойства Category, Title, Meta; иерархия новостная: заголовок главнее категории и источника), иконка Bookmark Filled (accent/default), всего 66 иконок.
- prelude.js: mkParagraph (абзац Body/M, FILL, перенос). snippets.md: раздел «Длинный экран и текст статьи» с кодом (порядок resize и primaryAxisSizingMode), рецепты byline, цитаты, обложки.
- SKILL.md: строки для новости, статьи, закладки; статья без TabBar (противоречие про TabBar в длинном экране убрано); лимиты NewsCard. audit.js: NewsCard в списке компонентов.

## 1.13.0 — 2026-11-27
- Раунд 13 («Барахолка», маркетплейс объявлений, 8/10): новые компоненты MessageInput (Input и круг отправки) и PhotoTile (Kind=Add/Filled); проверены в Light и Dark.
- Новый файл references/audit.js: аудит одной функцией `audit(rootId)`; prelude.js дополнен mkText, mkHeader, mkTabBar (меньше копирования кода в каждый вызов), дубли убраны из snippets.md.
- Аудит: текст в ChatBubble не считается `wrapped`, из списка дефолтов убраны обычные подписи «Название», «Описание» (ложные срабатывания).
- SKILL.md: рейтинг красится в text/warning, рецепт экрана длиннее 844, строки про загрузку фото и карточку товара в чате. keys.md: MessageInput, PhotoTile.

## 1.12.0 — 2026-11-27
- Раунд 12 («Сходка», события и чат, 8/10): новый компонент ChatBubble (Direction=In/Out, Text, Time, Show time), текст переносится на 246 px, высота HUG; проверен в Light и Dark.
- Новый файл references/prelude.js: готовый пролог (хелперы, mkPanel, mkRow, шрифты) для вставки в каждый вызов; проверен выполнением.
- Аудит: проверка `budget` (дети не влезают в кадр фиксированной высоты), `wrapped` только для текста внутри экземпляров, пояснение про ложные срабатывания `placeholders`.
- SKILL.md: строки для чата и события (рецепты на ListRow и ChatBubble), список отсутствующего обновлён. keys.md: ChatBubble, коллекция Theme через getVariableCollectionByIdAsync. snippets.md: пример второго состояния SegmentedControl.

## 1.11.0 — 2026-11-27
- Раунд 11 (доставка «Курьер», 7/10): новый компонент StepRow (шаг статуса с линией, Done/Current/Todo, Title/Subtitle/Show line); проверен в Light и Dark.
- SKILL.md: Select со значением только State=Filled, бюджет высоты учитывает обводку панели (+2 px), ограничение Stepper внутри панели, уточнено правило CTA и Primary для корзины, обновлён список отсутствующего (радио-маркер, TextArea, карта, StoreCard, Banner, позиция корзины).
- snippets.md: хелпер mkPanel, рецепт колонки StepRow, аудит с проверкой переноса текста (`wrapped`), COMP дополнен. keys.md: StepRow, подсказка по sandbox.

## 1.10.0 — 2026-11-27
- Раунд 10 (подкасты «Эфир», 7,5/10): +7 иконок (Play, Pause, Skip Forward, Skip Back, Download, Headphones, Mic), всего 65.
- SegmentedControl: активный сегмент accent/subtle с рамкой accent/default и подписью text/link (в Dark прежний surface/card был темнее контейнера и читался как выключенный).
- keys.md: пояснение «set или вариант», что инстанцировать. snippets.md: примеры SegmentedControl, Stepper, PlanCard, текст слоя value в Input; рецепты обложки, строки загрузки, мини-плеера; DEFAULTS +«Значение». SKILL.md: строки для обложки, плеера, мини-плеера, раздел про Dark у SegmentedControl, обновлён «Чего нет».

## 1.9.0 — 2026-11-27
- Раунд 9 (трекер задач «Дела», 8/10): новый компонент Checkbox (круг 24, Off/On). +4 иконки (Folder, Bar Chart, Repeat, Flag), всего 58. Исправлены описания иконок Plane, Swap Vertical, Minus (были скопированы от Close Circle).
- SKILL.md: строка Checkbox, стиль подписи рядом с Input (Body/S), порядок «FILL, потом setProgress» и ширина 324 в карточке с рамкой, раздел «Куда вести Настройки», обновлён «Чего нет».
- keys.md: Checkbox. icons.md: 4 иконки и подбор. snippets.md: рецепты StatTile, ProjectCard, строка задачи; пометка о ложном срабатывании placeholders.

## 1.8.0 — 2026-11-27
- Раунд 8 (авиабилеты «Рейс», оценка 8/10): новые компоненты SegmentedControl (2-3 сегмента), Stepper («− N +»), вариант Input `Type=Select` (поле с шевроном для списков и дат). +3 иконки (Plane, Swap Vertical, Minus), всего 54.
- SKILL.md: строки таблицы для Select/SegmentedControl/Stepper, критерий CTA и Primary для промежуточных шагов, экран без главной кнопки, высоты Input (100/76/48) в бюджете, образец потока поиск-результаты-детали-оплата, крупное значение в ListRow, обновлён раздел «Чего нет».
- keys.md: Input 20 вариантов (ключи Select), SegmentedControl, Stepper. icons.md: Plane, Swap Vertical, Minus и подбор для транспорта. snippets.md: проверенный рецепт перекраски иконки; DEFAULTS расширен.
- Проверено: заявленный в отчёте сбой перекраски иконки не воспроизводится (стрелки привязаны к text/secondary).

## 1.7.0 — 2026-11-27
- Раунд 7 (изучение английского «Слово», оценка 8/10): новые компоненты ProgressBar, Option (Default/Selected/Correct/Wrong), PlanCard (Default/Selected); у ListRow слот ведущей иконки (`Show lead`, `Lead icon`). +7 иконок (Flame, Book, Trophy, Globe, Settings, Volume, Close Circle), всего 51.
- SKILL.md: новые строки в таблице, лимиты Option/PlanCard, Chip FILL, экраны потока (урок, квиз, оплата) без TabBar, Close вместо стрелки в Header, Dark по умолчанию под Light, обновлён раздел «Чего нет».
- snippets.md: добавлены `mkSpring` (на него уже ссылались), `mkRow`, `setProgress`; аудит: `detached`, `primaryCount`, плейсхолдеры только у видимых узлов, пояснение про `total`.
- tokens.md: text/link допустим для акцентных цифр.

## 1.6.0 — 2026-11-27
- Раунд 6 (аренда квартир «Домик»): новый компонент ListingCard (Layout=Card/Row, свойства Price/Title/Address/Show tag/Show favorite/Favorite). +6 иконок (Share, Wifi, Bed, Area, Car, Heart Filled), всего 44.
- SKILL.md: бюджет высоты content (724/788/780/844), ширина и перенос Chip, две пружины для центра EmptyState, пустое состояние корневой вкладки с TabBar, убрано противоречие про «товар» в TutorCard, как смотреть скриншот, y=100 и Dark под Light, пропуск discovery через search_design_system, описание шире (каталог, объявления).
- snippets.md: аудит дополнен проверками `clipped` (контент вне контейнера) и `unboundNums` (отступы, зазоры, радиусы без переменных), Chip в проверке касания, DEFAULTS сверен с реальными значениями; mkHeader; мелкие рецепты; ListingCard.
- keys.md: ListingCard, Chip Default = surface/card.

## 1.5.0 — 2026-11-27
- Раунд 5 (клиника): +3 иконки (Phone, Check Circle, Medical Cross), всего 38.
- Новые компоненты: Chip (Default/Selected/Disabled, высота 44), SectionHeader (заголовок + действие), EmptyState (Size=Section/Screen). Chip исправляет перевёрнутую иерархию выбранного тега в Dark.
- SKILL.md: строки таблицы для новых компонентов, пустое состояние через EmptyState, лимиты ListRow (стили текста, value, аватар+тег), смена тега в TutorCard, `inst.remove()`, имена тестовых кадров, пример «Ожидает».
- snippets.md: mkText с цветом, рецепт Chip/SectionHeader/EmptyState, аудит с placeholders и modes.

## 1.4.0 — 2026-11-27
- Раунд 4 (отели): +3 иконки (Map Pin, Users, Image), всего 35.
- SKILL.md: иерархия заголовков, рецепты выбора из списка, фильтров-чипов, фото-заглушки, отзыва, рейтинга; результаты поиска с TabBar; лимиты текста в ListRow/TutorCard; порядок сборки кадра; убран дубль про TabBar.
- snippets.md: mkTabBar, пружина и строка секции, перенос тегов, позиция Dark в конец ряда, аудит с проверкой выхода за кадр.
- keys.md: формула позиции новых кадров, Header слот 44 по ширине, иконки Input недоступны, убрана непроверенная подсказка про импорт по key.
- Проверено в раунде: ID, ключи и свойства совпали с файлом.

## 1.3.0 — 2026-11-27
- Раунд 3 (банк): +14 иконок (Filter, More, Edit, Trash, Lock, Qr Code, Arrow Up/Down/Up Right, Heart, Bag, Card, Wallet, Info), всего 32.
- Новые переменные text/success и text/warning (Light и Dark).
- Header: слоты 44 px (зона касания 44×56).
- SKILL.md: CTA = деньги или запись; таблица «экран → TabBar»; названия вариантов TabBar служебные; рецепт пустого состояния; мало/много контента; нет статус-бара; десктоп не собирать, готовая фраза ответа; секция с действием; положительные суммы.
- snippets.md: хелперы принимают полные и короткие ID; один способ позиции Dark-клона; расширенный аудит (обводки, шаг 4, фиксированный текст).
- keys.md: sandbox описана верно; Input default value = плейсхолдер.

## 1.2.0 — 2026-11-27
- Новые компоненты: Switch (Off/On), Divider.
- ListRow: слоты Tag, Chevron, Switch (свойства Show tag, Show chevron, Show switch, Switch).
- Новая переменная space/0.
- Dark: accent/default = primary600, hover = primary500, pressed = primary700 (белый текст на кнопке был ниже 4.5:1).
- SKILL.md: порядок действий, если компонента нет; что считать верхним уровнем для TabBar; новые строки в «Что когда брать» (настройки, статусы, деструктивные действия).
- snippets.md: padding панели с ListRow, красная подпись, положение Dark-клона, аудит обводок.
- keys.md: полное описание ListRow (padding, слои, свойства), Switch, Divider.

## 1.1.0 — 2026-11-27
- Исправлено: векторы всех 18 иконок были смещены в левый верхний угол 24×24, теперь по центру (иконки в Header, Button, TabBar, Input стояли выше базовой линии).
- Новый компонент ListRow (строка списка/заказа/итога).
- Новый файл references/snippets.md: готовый код привязки, экземпляров, Dark и аудита.
- SKILL.md: рецепт контейнера-панели, строки в «Что когда брать» (ресторан/курс/товар в TutorCard, статусы, крупные цифры), универсальный шаг сборки, правило 11 через аудит.
- keys.md: разведены Archive и sandbox, описания TutorCard Rating, Header action, TabBar labels.

## 1.0.1 — 2026-11-27
- Правило 9: на мобильных экранах кнопки только Size=L, Size=M не использовать (раньше формулировка про «десктоп» противоречила разделу «Чего нет»).

## 1.0.0 — 2026-11-27
- Первая версия системы «Репетитор рядом».
- Переменные: Primitives, Theme (Light/Dark, 27 семантических цветов), Spacing, Radius, Size. 8 текстовых стилей Inter.
- 18 иконок.
- Компоненты: Button (32 варианта), Input (15), Tag (5), Avatar (3), TutorCard, Header, TabBar (4).
- 4 экрана-образца в Light и Dark: Вход, Главная, Профиль репетитора, Запись.
