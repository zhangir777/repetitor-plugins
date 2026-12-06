---
name: repetitor-design-system
description: "v3.1.0 — Design system «Репетитор рядом», стиль «Пластилин 2.0» (поиск репетиторов и AI-репетиторов: фиолетовый акцент, мягкие тени, круглые формы, Rubik + Nunito, Light/Dark через режим переменных). 62 компонента на 8 страницах (навигация, кнопки, поля, карточки, расписание, чат, профиль, состояния) + 37 иконок. Use when building, editing or reviewing screens, flows, components or UI in Figma (use_figma) or code for the Репетитор рядом product: login, OTP, search, tutor list, tutor profile, booking, payment, schedule, chats, AI tutor, profile, empty/error states, filters. Любой набор экранов собирается как флоу в формате преподавателя: доска Light + её копия Dark, имя над экраном, описание под ним, стрелки с подписями. Also use when the user says «по дизайн-системе», «собери экран», «собери флоу», «флоу», «user flow», «проверь макет», «Пластилин», «Репетитор рядом»."
---

# Репетитор рядом: система дизайна v3.1.0 («Пластилин 2.0»)

Мобильное приложение (390×844) для поиска репетиторов и AI-репетиторов. Характер: мягкий, дружелюбный, объёмный.
Фиолетовый акцент, большие радиусы, тени вместо рамок, цветные плитки (accent2..5), фон bg с двумя декоративными кругами.
Шрифты: Rubik Bold (заголовки, цифры), Nunito (текст). Inter и другие шрифты не используются.

Файл Figma «Репетитор рядом»: `udpcHLKVTTYt66l2tiW2AU`. Все ID ниже работают только в нём.

## Быстрый старт

1. `create_session` на файл, затем `use_figma` (skillNames `figma-use,figma-generate-design`).
2. В КАЖДЫЙ вызов вставляй `references/prelude.js` (переменные, стили, `mk`, `retext`, `mkScreen`), для флоу ещё
   `references/flow.js`. Без комментариев это около 14 KB, лимит вызова 50 000 знаков.
3. Страницу выбирай один раз за вызов: найди по имени, `await figma.setCurrentPageAsync(page)`.
4. Собери, затем `references/audit.js` (ROOT = доска или экран) и скриншот. Ожидай все массивы аудита пустыми.

## Железные правила

1. **Только компоненты системы.** Экран = инстансы из `keys.md` (`mk('Name', props, parent, 'FILL')`). Detach запрещён.
   Нет нужного компонента: возьми ближайший, напиши пользователю, чем заменил, предложи добавить в систему.
2. **Цвет только переменными** (коллекция 229:8056): `fill(n,'accent')`, `stroke(n,'line')`. Hex в слоях запрещён.
3. **Текст только стилями** (`txt(parent, 'Текст', 'H2', 'text')`, имена стилей в `S`). Свой размер и вес не задавать.
4. **Отступы и радиусы переменными:** `sp()`, `pad()`, `rad()`. Поля экрана 20, зазор между блоками 16.
5. **Одна Primary-кнопка на экран.** Остальное Secondary / Ghost.
6. **Тени вместо рамок:** карточки со стилем Shadow/Card. У контейнеров `clipsContent=false` (`al()` ставит сам),
   иначе тень обрезается.
7. **Dark = режим Dark (229:9) на доске или экране** (`pairUp`: Light и Dark рядом на одной доске), а не перекраска руками.
8. **Иконки только из `icons.md`** (26 шт.), через `icon(name, parent, size)` или свойство `Иконка` у Icon button.
9. **Демо-тексты согласованы со сценарием:** один репетитор, один предмет, одна цена и время на всех шагах флоу.

## Страницы системы

| Страница | ID | Что там |
|---|---|---|
| Иконки | 1:98 | 26 мастеров иконок |
| Навигация | 264:2 | Tab bar, Status bar, Header |
| Кнопки | 265:2 | Button, Icon button |
| Поля и выбор | 266:2 | Input, OTP cell, Chip, Segmented, Switch, Radio, Range slider, Text field, Password field, Link, Checkbox, Or divider, Resend code, Password strength, Rating |
| Карточки | 270:2 | Tutor card, Next lesson, Booking*, Order summary, Payment option, Bottom bar… |
| Расписание | 272:230 | Day cell, Time chip, Month switcher, Lesson card, Mini stat |
| Чат | 273:2 | Chat row, AI cards, Message, Composer… |
| Профиль | 274:230 | Profile row, Balance/Progress card, Menu row, Tutor hero, Secure note |
| Состояния | 277:230 | Skeleton, Empty state, Error banner, Filter sheet, Scrim, Page dots, Onboarding art, Toast, Dialog, Notification row |

Документация: Cover 301:2, Read me 301:27, Цвета 297:2, Типографика 298:2, Отступы 299:2, Иконки 302:2.
Образцы: Key screens 1:105 (18 экранов × 2 темы), полный флоу «Flow · полный» 362:2 (доска 363:383, 54 пары Dark|Light), примеры флоу на странице
«Flow examples (v3.0.0)» 323:2: поиск и запись (325:313), чаты и ИИ-репетитор (328:325),
фильтры, пустой результат и оплата (329:604), вход и восстановление пароля 346:1422 (12 экранов),
профиль, уведомления, отмена урока и отзыв 353:1966 (13 экранов). Новые доски: Light и Dark парами на одной доске.

## Как собрать флоу (по умолчанию для любого набора экранов)

```js
const b = await mkBoard({ title: 'Пример 1 · Поиск и запись', sub: 'Кто, что и зачем делает.' });
const row = await mkRow(b, 'Сценарий 1', 'Найти и записаться');
let { screen, body } = await mkStep(row, 1, 'Поиск', 'Описание под экраном.', { tab: 'Главная' });
// ... mk(...) в body ...
await mkArrow(row, 'Тап по карточке');
({ screen, body } = await mkStep(row, 2, 'Профиль', '...', { tab: null }));   // null = без Tab bar
// ...
const dk = await pairUp(b);   // к каждому экрану его Dark-копия рядом
return { board: b.id, dark: dk };
```

- `mkScreen` (внутри `mkStep`) делает: фон bg + 2 круга, Status bar, `body` (gap 16, отступы 8/20/20/20), Tab bar.
- Длинный флоу: несколько рядов (`mkRow`), `spacer(row, w)` для пустого места. Большой флоу дели на вызовы
  по рядам, передавая ID доски строкой; `pairUp` в самом конце.
- После сборки: `audit.js` на Light-доске, скриншот доски (maxDimension ~1100, каждый раз чуть другое значение:
  get_screenshot кэширует по узлу и размеру).

## Подводные камни (проверено на тестах)

- `findAll` с колбэком падает на TEXT-узлах инстансов: сначала проверяй `type`, потом свойства.
- **Пружина** (прижать кнопку вниз): создать frame → `body.appendChild` → только потом `layoutSizingVertical='FILL'`.
- **Нижние элементы вне body:** Bottom bar кладут прямо в screen (после body), не в body.
- **Tutor hero** — прямо в screen перед body (`screen.insertChild(screen.children.indexOf(body), hero)`). Имени в нём нет:
  добавь H2 имя, Body/M muted подпись и 3 Stat card в начале body.
- **Оверлеи:** Scrim (0,0) и Filter sheet (0,236) добавляются последними в screen, `layoutPositioning='ABSOLUTE'`.
- **Day cell:** только 3 комбинации (Обычный+Есть, Обычный+Нет, Выбран+Нет). Тексты по умолчанию 'Пн'/'7', 'Вт'/'8', 'Ср'/'9'.
- **Time chip:** текст по умолчанию '10:00', у варианта Да — '16:30'; меняй через `retext`.
- **Header Раздел:** заголовок без свойства, `retext(h, 'СООБЩЕНИЯ', 'НОВОЕ')`.
- Тексты без свойства (инициалы, суммы в Order summary, детали записи) меняются только `retext`. Проверяй, что
  они совпадают со сценарием (предмет, цена, дата).
- Не называй переменную `d` внутри циклов (конфликт с хелперами).
- Paint с переменной и opacity < 1 в инстансе рисуется непрозрачно: ставь paint 1 + opacity слоя.
  Тонированный фон компонента (Error banner) = отдельный слой `bg` (ABSOLUTE, STRETCH, opacity слоя), у рамки fills пусто.
  Не задавай fills и высоту инстансам баннеров, toast, карточек: только свойства и `retext`. Аудит ловит `opaqueTint`.
- Стиль на мастере может сбросить override шрифта в инстансах: после правки мастера проверь инстансы.

## Когда читать справочники

| Файл | Когда |
|---|---|
| `references/keys.md` | всегда перед сборкой: 62 компонента, свойства, размеры, заметки |
| `references/tokens.md` | цвета (hex для кода и сверки), отступы, радиусы, стили текста |
| `references/icons.md` | нужны иконки |
| `references/snippets.md` | готовые рецепты: чипы, календарь, слоты, hero, оверлей, чат, оплата, вход и ошибки, профиль, уведомления, Dialog, отзыв |
| `references/prelude.js`, `flow.js` | вставлять в каждый вызов |
| `references/audit.js` | проверка после сборки |
| `references/changelog.md` | история версий |

## Код (не Figma)

Цвета и размеры бери из `tokens.md` (обе темы), шрифты Rubik 700 и Nunito 400/600/800, радиусы и отступы из шкалы.
Компоненты называй так же, как в `keys.md`.
