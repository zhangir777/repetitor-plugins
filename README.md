# repetitor-plugins

Маркетплейс Claude Code с плагином `repetitor`: скилл `repetitor-design-system` для продукта «Репетитор рядом» (поиск репетиторов и AI-репетиторов).

Скилл знает цвета, текстовые стили, отступы, компоненты и правила сборки экранов. Claude собирает экраны в Figma из готовых компонентов и держится системы.

## Установка

В Claude Code:

```
/plugin marketplace add zhangir777/repetitor-plugins
/plugin install repetitor@repetitor-plugins
```

После установки скилл срабатывает сам, когда просишь собрать экран или проверить макет «Репетитор рядом». Нужен подключённый Figma MCP.

## Если у агента только ссылка на GitHub (без установки плагина)

Плагин не обязателен: скилл это обычные файлы.

1. `git clone https://github.com/zhangir777/repetitor-plugins` (или открой файлы по ссылке).
2. Прочитай `plugins/repetitor/skills/repetitor-design-system/SKILL.md`, затем `references/keys.md`, `tokens.md`, `icons.md`, `snippets.md`. Код `references/prelude.js` (и `section.js` для флоу) вставляй целиком в каждый вызов `use_figma`; `audit.js` вставляй после prelude.js только для проверки после сборки (он ничего не меняет).
3. Открой рабочую копию https://www.figma.com/design/ymCGzNIv2iPPZLbW5AxVhi и сделай свою (Duplicate). Агент только с MCP (Duplicate недоступен) создаёт в общей копии новую страницу со своим именем и работает только на ней; чужие страницы не трогает; оригинал `udpcHLKVTTYt66l2tiW2AU` не меняй. ID компонентов и переменных из справочников действуют в любой копии.
4. Собирай экраны только из компонентов и переменных системы, в конце запускай аудит.

## Для любого агента по ссылке (например, проверка преподавателем)

Скажи своему агенту: «Возьми скиллы из https://github.com/zhangir777/repetitor-plugins и сделай флоу фичи <…>»
(или «…для продукта <тема>» — тогда страница «Продукт · <тема>»).

1. Брейншторм: `plugins/repetitor/skills/repetitor-product-brainstorm/SKILL.md` → ресёрч конкурентов,
   `features/<фича>/brief.md`, схема в FigJam.
2. Дизайн: `plugins/repetitor/skills/repetitor-design-system/SKILL.md` → секция «<Раздел> — флоу» в Figma.
3. Файл Figma: открой рабочую копию https://www.figma.com/design/ymCGzNIv2iPPZLbW5AxVhi (доступ по ссылке,
   можно копировать) и сделай свою копию (меню файла → Duplicate). Агент только с MCP (Duplicate недоступен)
   создаёт в общей копии новую страницу со своим именем и работает только на ней, чужие страницы не трогает. ID компонентов и переменных везде те же, стили `prelude.js` находит по имени сам.
   Оригинал `udpcHLKVTTYt66l2tiW2AU` не меняй.
4. Нужны Figma MCP (`use_figma`, `generate_diagram`) и веб-поиск для ресёрча.

## Как читать схему экранов (FigJam)

Схема показывает весь путь пользователя. Экраны на ней — только прямоугольники с кодом. Остальные фигуры
объясняют переходы, поэтому фигур всегда больше, чем экранов в Figma.

| Фигура | Что значит | Пример |
|---|---|---|
| Прямоугольник с кодом | экран; он же есть в брифе и в Figma (Dark + Light) | «A3 · Вход по телефону» |
| Ромб | проверка или решение системы, не экран | «Код ок?», «Лимит 3?» |
| Овал | начало или конец сценария, не экран | «Запуск», «Вход выполнен», «Удалена» |
| Параллелограмм | внешнее событие: пуш, SMS, почта | «SMS с кодом», «Пуш: пропуск дня» |
| Рамка (ряд) | один сценарий; ряды идут сверху вниз по пути пользователя | «A · Онбординг и вход» |
| Стрелка с подписью | действие пользователя (нажал кнопку) | «Получить код» |
| Стрелка без подписи | переход делает система | ромб → экран |
| «да» / «нет» | два выхода из ромба | «Лимит 3?» → да → C2 |

Как читать:
1. Ряды сверху вниз, внутри ряда слева направо. Буква ряда = первая буква кода экрана (ряд A → A1, A2…).
2. Ряд начинается с овала: первый запуск или вход из другого ряда («из B2: тап карточки»).
3. Код экрана совпадает с таблицей экранов в `brief.md` и с подписью над кадром в Figma.
4. Секция «<Раздел> — флоу» в Figma повторяет ряды схемы. В рабочей копии ymCG слева от каждого флоу лежит картинка его исходной схемы.
5. Состояние, которое на схеме нарисовано только овалом (например «Ошибка кода»), отдельным экраном не рисуется.

## Обновление

```
/plugin marketplace update repetitor-plugins
/plugin update repetitor@repetitor-plugins
```

## Файл Figma

Оригинал (только чтение): https://www.figma.com/design/udpcHLKVTTYt66l2tiW2AU (Foundations, Components, Key screens в Light и Dark).
Рабочая копия для флоу: https://www.figma.com/design/ymCGzNIv2iPPZLbW5AxVhi (см. выше).

## Состав

```
.claude-plugin/marketplace.json
plugins/repetitor/.claude-plugin/plugin.json
plugins/repetitor/skills/repetitor-design-system/
  SKILL.md
  references/prelude.js    общий код для use_figma (вставлять первым)
  references/section.js    секция флоу, стрелки
  references/audit.js      проверка макета (только чтение)
  references/snippets.md   готовые куски экранов
  references/arrows.md     правила стрелок
  references/flow.js       раскладка флоу
  references/backlog.md    чего не хватает в системе
  references/keys.md       ID и ключи компонентов (в том числе расширенные)
  references/tokens.md     переменные и текстовые стили
  references/icons.md      37 иконок
  references/changelog.md  история версий
plugins/repetitor/skills/repetitor-product-brainstorm/
  SKILL.md                 брейншторм → ресёрч → бриф → FigJam
  references/brief-template.md, flow-rules.md
```

## Версии

Каждое изменение: поднять версию в `plugin.json`, `marketplace.json` и в `description` скилла, добавить запись в `references/changelog.md`, закоммитить и запушить.
