# Токены (v1.31.1)

> В хелперы `V` и `style` из `snippets.md` можно передавать как полные ID из этой таблицы (`VariableID:1:48`, `S:…,`), так и короткие (`1:48`, хэш): хелперы сами убирают лишний префикс.

Коллекции: Primitives (`VariableCollectionId:1:2`, скрыта, scopes `[]`) → Theme (`VariableCollectionId:1:39`, режимы Light `1:1`, Dark `1:2`) + Spacing, Radius, Size.
В экранах и компонентах привязывают только **Theme, Spacing, Radius, Size**. Primitives напрямую не использовать.
Привязка: `figma.variables.getVariableByIdAsync(id)` → `setBoundVariableForPaint(paint, 'color', v)` для цвета, `node.setBoundVariable('paddingLeft', v)` для чисел.

## Theme (цвет): Light → Dark

| Имя | ID | Light | Dark | CSS | Когда брать |
|---|---|---|---|---|---|
| text/primary | VariableID:1:40 | neutral900 | neutral50 | var(--text-primary) | основной текст |
| text/secondary | VariableID:1:41 | neutral600 | neutral300 | var(--text-secondary) | подписи, вторичный текст |
| text/disabled | VariableID:1:42 | neutral500 | neutral400 | var(--text-disabled) | неактивное, плейсхолдер |
| text/on-accent | VariableID:1:43 | neutral0 | neutral0 | var(--text-on-accent) | текст на синей кнопке |
| text/on-cta | VariableID:1:44 | neutral900 | neutral900 | var(--text-on-cta) | текст на оранжевой кнопке (всегда тёмный) |
| text/link | VariableID:1:45 | primary600 | primary300 | var(--text-link) | ссылки, текст Secondary/Text кнопок, активная вкладка, акцентное крупное число или слово (отдельного text/accent нет) |
| text/success | VariableID:24:599 | success700 | success300 | var(--text-success) | положительные суммы, успех в тексте |
| text/warning | VariableID:24:600 | warning700 | warning300 | var(--text-warning) | предупреждение в тексте |
| text/error | VariableID:1:46 | error700 | error300 | var(--text-error) | текст ошибки |
| surface/page | VariableID:1:47 | neutral50 | neutral900 | var(--surface-page) | фон экрана |
| surface/card | VariableID:1:48 | neutral0 | neutral800 | var(--surface-card) | карточки, поля, шапка, таббар |
| surface/muted | VariableID:1:49 | neutral100 | neutral700 | var(--surface-muted) | неактивные поля, нейтральный тег |
| border/default | VariableID:1:50 | neutral300 | neutral600 | var(--border-default) | границы карточек, разделители |
| border/strong | VariableID:1:51 | neutral500 | neutral400 | var(--border-strong) | границы полей ввода |
| accent/default | VariableID:1:52 | primary600 | primary500 | var(--accent-default) | основная кнопка, главный акцент |
| accent/hover | VariableID:1:53 | primary700 | primary300 | var(--accent-hover) | наведение |
| accent/pressed | VariableID:1:54 | primary800 | primary200 | var(--accent-pressed) | нажатие |
| accent/subtle | VariableID:1:55 | primary50 | primary900 | var(--accent-subtle) | светлый синий фон: Secondary, выбранный тег, аватар |
| accent/subtle-hover | VariableID:1:56 | primary100 | primary800 | var(--accent-subtle-hover) | наведение на subtle |
| cta/default | VariableID:1:57 | accent500 | accent500 | var(--cta-default) | оранжевая кнопка записи и оплаты |
| cta/hover | VariableID:2:8 | accent600 | accent600 | var(--cta-hover) | CTA при наведении и нажатии |
| focus/ring | VariableID:1:58 | primary500 | primary300 | var(--focus-ring) | рамка поля в фокусе |
| status/error | VariableID:1:59 | error600 | error300 | var(--status-error) | рамка поля с ошибкой |
| status/error-bg | VariableID:1:60 | error50 | error900 | var(--status-error-bg) | фон тега «ошибка» |
| status/success | VariableID:1:61 | success700 | success300 | var(--status-success) | текст тега «успех» |
| status/success-bg | VariableID:1:62 | success50 | success900 | var(--status-success-bg) | фон тега «успех» |
| status/warning | VariableID:1:63 | warning700 | warning300 | var(--status-warning) | текст тега «ожидает» |
| status/warning-bg | VariableID:1:64 | warning50 | warning900 | var(--status-warning-bg) | фон тега «ожидает» |
| state/disabled-bg | VariableID:1:65 | neutral200 | neutral700 | var(--state-disabled-bg) | фон неактивной кнопки |


Dark-режим акцента (с 1.2.0, для контраста белого текста на кнопке не ниже 4.5:1): accent/default = primary600, accent/hover = primary500, accent/pressed = primary700. В Light без изменений.

## Primitives (справка, не привязывать)

- neutral 0 `#FFFFFF`, 50 `#F8FAFC`, 100 `#F1F5F9`, 200 `#E2E8F0`, 300 `#CBD5E1`, 400 `#94A3B8`, 500 `#64748B`, 600 `#475569`, 700 `#334155`, 800 `#1E293B`, 900 `#0F172A` (VariableID:1:3 … 1:13).
- primary 50 `#EEF3FE`, 100 `#DCE6FD`, 200 `#B9CCFB`, 300 `#8EAAF6`, 500 `#4A78EA`, 600 `#2557D6`, 700 `#1D45AD`, 800 `#183A8C`, 900 `#142F70` (1:14 … 1:22).
- accent (оранжевый) 100 `#FFE3BD`, 500 `#FF9F1C`, 600 `#E88800` (1:23 … 1:25).
- error 50 `#FEF2F2`, 300 `#FCA5A5`, 600 `#DC2626`, 700 `#991B1B`, 900 `#7F1D1D` (1:26 … 1:30).
- success 50 `#F0FDF4`, 300 `#86EFAC`, 700 `#15803D`, 900 `#14532D` (1:31 … 1:34).
- warning 50 `#FFFBEB`, 300 `#FCD34D`, 700 `#92400E`, 900 `#78350F` (1:35 … 1:38).

## Spacing (scope GAP, сетка 4 px)

| Имя | ID | px |
|---|---|---|
| space/0 | VariableID:18:2 | 0 (padding панели с ListRow, gap без зазора) |
| space/4 | VariableID:1:67 | 4 |
| space/8 | VariableID:1:68 | 8 |
| space/12 | VariableID:1:69 | 12 |
| space/16 | VariableID:1:70 | 16 |
| space/24 | VariableID:1:71 | 24 |
| space/32 | VariableID:1:72 | 32 |
| space/48 | VariableID:1:73 | 48 |
| space/64 | VariableID:1:74 | 64 |

Поля экрана 16, зазор между блоками 16, внутри группы 8, между иконкой и текстом 8.

## Radius (scope CORNER_RADIUS)

| Имя | ID | px | Где |
|---|---|---|---|
| radius/8 | VariableID:1:76 | 8 | кнопки, поля |
| radius/12 | VariableID:1:77 | 12 | мелкие панели |
| radius/16 | VariableID:1:78 | 16 | карточки |
| radius/full | VariableID:1:79 | 999 | теги, аватары |

## Size (scope WIDTH_HEIGHT)

| Имя | ID | px |
|---|---|---|
| size/control-m | VariableID:1:81 | 40 (кнопка M) |
| size/control-l | VariableID:1:82 | 48 (кнопка L, поле) |
| size/touch | VariableID:1:83 | 44 (минимальная зона касания) |
| size/icon | VariableID:1:84 | 24 |

## Текстовые стили (Inter)

Применять: `await node.setTextStyleIdAsync('<id>')` (id с запятой на конце). Шрифты перед записью текста загрузить: `Inter Regular`, `Inter Semi Bold`, `Inter Bold` (именно «Semi Bold» с пробелом).

| Стиль | Начертание | Размер/интерлиньяж | ID | Где |
|---|---|---|---|---|
| Display | Bold | 48/56 | S:5a63fcc2454020f927b6ed85f858cedfb405e175, | обложка |
| Heading/H1 | Bold | 36/44 | S:32797a5d5eb17300effce210b66b98a8da6cff26, | крупная цифра, заголовок большого экрана |
| Heading/H2 | Semi Bold | 28/36 | S:73c28f2846d0da992258847e35b923c3e788a478, | вводная строка под Header, название объекта, имя в профиле |
| Heading/H3 | Semi Bold | 20/28 | S:d69f13725166d9362ee4a135bbcf9fc678cf7082, | заголовок блока, шапка |
| Body/M | Regular | 16/24 | S:f11b85b6f3ae996da89c9c76db0b436fe091adb3, | основной текст |
| Body/S | Regular | 14/20 | S:c869f6819c6a89f1efadc800c60c043e51dac393, | вторичный текст, значения полей |
| Label/M | Semi Bold | 14/20 | S:b9d13252941f9b32b2e283de3f3229d3fe75929f, | кнопки, теги, подписи полей |
| Caption | Regular | 12/16 | S:1084f84be16124808abaf3281bd8102cd8518cd7, | подсказки, мелкие данные |

## Добавлено в v1.22.0 (коллекция Theme, Light/Dark)

| Переменная | ID | Назначение |
|---|---|---|
| overlay/scrim | 153:175 | затемнение Scrim: тёмное в обоих режимах (раньше text/primary белил экран в Dark) |
| button/danger | 153:176 | заливка ButtonDanger: красная в Light и в Dark |
| button/on-danger | 153:177 | текст на ButtonDanger, белый в обоих режимах |
