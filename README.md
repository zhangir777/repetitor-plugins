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
2. Прочитай `plugins/repetitor/skills/repetitor-design-system/SKILL.md`, затем `references/keys.md`, `tokens.md`, `icons.md`, `snippets.md`. Код `references/prelude.js` и `references/audit.js` вставляй целиком в каждый вызов `use_figma`.
3. Работай в файле Figma `udpcHLKVTTYt66l2tiW2AU` (страница sandbox). ID компонентов и переменных из справочников действуют в этом файле (библиотека опубликована в команду, Primitives скрыт). Нужен доступ на редактирование.
4. Собирай экраны только из компонентов и переменных системы, в конце запускай аудит.

## Обновление

```
/plugin marketplace update repetitor-plugins
/plugin update repetitor@repetitor-plugins
```

## Файл Figma

https://www.figma.com/design/udpcHLKVTTYt66l2tiW2AU (Foundations, Components, Key screens в Light и Dark).

## Состав

```
.claude-plugin/marketplace.json
plugins/repetitor/.claude-plugin/plugin.json
plugins/repetitor/skills/repetitor-design-system/
  SKILL.md
  references/keys.md       ID и ключи компонентов (в том числе расширенные)
  references/tokens.md     переменные и текстовые стили
  references/icons.md      122 иконки
  references/changelog.md  история версий
```

## Версии

Каждое изменение: поднять версию в `plugin.json`, `marketplace.json` и в `description` скилла, добавить запись в `references/changelog.md`, закоммитить и запушить.
