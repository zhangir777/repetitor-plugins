# Иконки (v1.0.0)

18 иконок, страница Icons (1:98). Все 24×24, контур 2 px, скруглённые концы, цвет контура привязан к `text/primary`. Внутри каждой один векторный слой `glyph`.

Правила:
- Иконку вставляют экземпляром компонента, размер 24 (для звезды рейтинга 16).
- В кнопках и полях иконку меняют через INSTANCE_SWAP (`Icon#2:66` у Button). Вариант на каждую иконку не создают.
- Цвет иконки меняют заливкой контура слоя `glyph`, привязывая переменную: `inst.children[0].strokes = [setBoundVariableForPaint(p, 'color', textVar)]`. Подпись и иконка рядом всегда одного цвета.
- Иконок нет в наборе: не рисуй свои, а выбери ближайшую из списка или скажи, что иконки нет (см. «Чего нет» в SKILL.md).

| Имя | ID | key |
|---|---|---|
| Actions/Plus | 1:111 | a52e390ad9583d72c09a467dc14f14da4687695e |
| Actions/Search | 1:114 | 0ee912a6c5b615d6d0d46019622656dc39d26db9 |
| Actions/Check | 1:117 | 40c3117c2652793a7a3106824e3b2c3124c0a7d8 |
| Actions/Close | 1:120 | a86c9015a765b16b103e5f74d02cc727b99573ab |
| Actions/Eye | 1:123 | 3618263f1e93be3cb24ec7eedae477a415fbca48 |
| Arrows/Arrow Right | 1:126 | 053e340a0ed773f2cbe04ba9b69c9dad3d9abf80 |
| Arrows/Arrow Left | 1:129 | c7c102724a6868bb9704ec9085a6ee4b1648e8e6 |
| Arrows/Chevron Right | 1:132 | 345c0b83da68e1e75feacf192beb2d42e1bbffb9 |
| Arrows/Chevron Down | 1:135 | 28fe719766ff13f6db66e78e35a13b81572ae790 |
| Content/Star | 1:138 | ab1b4ac001de62d2f874998a8e1bc078e66f297d |
| Content/Calendar | 1:141 | 958b4c60870bc37505a76febed85424313b2610d |
| Content/Clock | 1:144 | 3012a45b519e74493e323e1e937a51a301538a8b |
| Content/Bookmark | 1:147 | 9d2242e8c8089f5d23b9b922d59631ca8319f2fb |
| Content/Message | 1:150 | c322ba5d4dc34ed5d4d835ef930440aeaa7b3b52 |
| Navigation/Home | 1:153 | 7baaacafeb44ced1c1226c5b5e36c6c4b5679322 |
| Navigation/User | 1:156 | f06f081078b1ba27591b8246758f82a3e3bd48ed |
| Navigation/Bell | 1:159 | 7149e48c120fa5fa9fbf2c476dadf206e58b4e61 |
| Status/Spinner | 1:162 | fa730127d32c9a5017a941f9c90b8d716c549d54 |

Подбор: назад = Arrow Left; вперёд, «подробнее» = Chevron Right; раскрыть = Chevron Down; поиск = Search; показать пароль = Eye; рейтинг = Star; запись, дата = Calendar; время = Clock; чат = Message; уведомления = Bell; профиль = User; главная = Home; закрыть = Close; готово = Check; добавить = Plus; загрузка = Spinner; избранное = Bookmark.
