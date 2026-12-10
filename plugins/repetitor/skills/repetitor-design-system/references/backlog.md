# DS backlog: what the product runs were missing

Source: two clean agent runs on other products, built only from this DS.
p1 «Свои» (food delivery, 76 screens) and p2 «Копилка» (family budget, 44 screens).
Full notes: `D:\design-runs\p1\product\gaps.md`, `D:\design-runs\p2\product\gaps.md`.
Use this list when adding components. Items needed by both runs come first.

## Needed by both runs (do first)
| Component / change | p1 used instead | p2 used instead |
|---|---|---|
| **List row** (leading avatar/icon, title, subtitle, trailing value, optional chevron) | Booking tutor / Chat row for orders, history | Chat row for every transaction (retext + tint) |
| **Bottom sheet** with a content slot | hand-made frame | hand-made frame (B7, C2); Filter sheet is tutor-only |
| **Badge / status pill** (role, order status) | text in a caption | text in Profile row caption |
| **Tab bar**: icon + label per tab as properties, 4 or 5 tabs | 4-tab bar by hand | swapComponent on icons + retext |
| **Header**: properties for title, icon, show/hide button | retext, extra «+» | «+» swapped to Settings by hand; hiding the «+» inside the instance fails (API error), E1 keeps a duplicate «+» |
| **Progress card**: «Значение» 0–100 property | — | bar width via paddingRight of `progress` (resize inside instance is ignored) |
| **Numpad / Quantity stepper** | qty stepper by hand | grid of Button Secondary |
| **Success hero** (illustration + big value) | «Заказ готов» from Empty state | E6 from Onboarding art |

## p1 only (food delivery)
Venue card, Menu item, Venue cover, Media/Photo (radius + placeholder), Current order bar, Order stepper, Courier card, Address header, Map placeholder, Floating cart, OTP error state.
Icons: Pin (локация; пока Globe), Bag, Minus, Scooter, Store, Receipt, Trash, Image, Share, Logout, Help.

## p2 only (family budget)
Amount display (NumXL with sign/currency), Donut chart (shares + legend), Category tile with icon (needs category icons), Goal card (name, «собрано из N», %), Contribution row (avatar, sum, mini bar), Settings row (icon, title, caption, Switch), Settings group (card wrapper), Radio row, Category row (initials or icon + count), Icon picker (grid), Code card (code + «Копировать»), Chip with avatar, Segmented «Выбран» property, Button «Опасный Ghost», Limit alert, Permission dialog, Dialog «Заголовок»/«Описание» properties, Code field (6 cells).

## Rules learned from the runs
- Text inside a tinted shape must be `onT` (audit `textOnTint`); in Dark `muted`/`text` vanish.
- Lists alternate tints: `tint(card, i)`, also avatars inside rows (audit `sameTint`).
- Deco blobs must not sit under text: move them to a free corner (p1 E2 had muted text on the pink blob).
- A comment/notes field is `Text field`, never `Input` «Поиск» (p1 «Оценка»).

## Runs p5–p6 (agy, reviews / chat)
- Rating: add Оценка=1/2/3 (now only 0/4/5).
- Attachment / upload component (file chip with name, size, remove) is missing.
- Segmented: no property for the active item (see above).

## Run p7 (agy, чат с репетитором)
- Bottom sheet (выбор: фото / галерея / файл) — собран вручную.
- Icons: Camera, Image, Paperclip (взяты Eye и Plus).
- Composer: превью фото и чип вложения перед отправкой.

## Run p10 (agy, поиск с фильтрами)
- Segmented с активным пунктом: agy взял Chips на F1.
- Bottom sheet (сортировка G1) — собран вручную; Radio row для вариантов сортировки.
- Icons: MapPin (взят Globe), ArrowUpDown (сортировка), Trash.

## Run p11 (agy, домашние задания)
- Attachment item с кнопкой удаления (фото / PDF перед сдачей) — взят File message.
- Voice answer player (голосовой ответ ученика) — взят File message.
- Homework status badge (Сдано / Проверено / Просрочено) — взят Chip.
- Icons: Upload (плюс уже записанные Camera, Image, Paperclip, Trash).

## Run p12 (оплата и подписка)
List row (простая строка списка; пока брали Chat row), иконки Trash, Receipt, Download, поле кода на 6 цифр
(OTP cell 80 px: 6 не влезают в 350), FigJam: текст в ромбе обрезается, стрелки через чужие ряды.

## Run p13 (профиль и настройки)
Settings row (строка настройки со стрелкой / переключателем), Radio row, Provider row (Google / Apple / телефон),
кнопка Danger Ghost (выйти / удалить аккаунт), иконки Camera, Trash, LogOut, Sun/Moon, Users.

## Run p14 (уведомления)
Settings row (повтор), Time picker (тихие часы), Segmented с выбором активного пункта.

## Run p15 (расписание и календарь)
Иконки Video/Camera, CalendarPlus, Download/Share; Radio row и Settings row (повтор); Badge / Status pill;
Day cell Выбран+Есть; Segmented с выбором активного пункта (повтор). Аудит: контент body под Tab bar,
декор под muted-текстом. FigJam: подписи между близкими узлами ряда налезают на узлы.

## Run p17 (отзывы и рейтинг)
Rating: Оценка=0 fill is accent2 (5 yellow stars) — make it muted; add Оценка=1/2/3. Header Раздел: property to hide «+».
Bottom sheet со слотом (сортировка C3 вручную); Rating breakdown (5★…1★ bars); блок ответа репетитора в Review card;
иконки Flag, Trash, Edit, ArrowUpDown.

## Run p16 (избранное и сравнение)
Bottom sheet со слотом (сортировка собрана вручную); таблица сравнения 2-3 репетиторов; иконки HeartFilled,
ArrowUpDown, Trash; Toast с кнопкой-действием («Отменить»); бейдж «Недоступен»; сердечко в Tutor card.
FigJam: подписи длиннее 15 знаков между близкими узлами ряда снова налезают на узлы.

## Run p18 (кабинет родителя)
Bar chart прогресса по неделям; Settings row со Switch; пилюля-переключатель ребёнка; Header Раздел с кнопкой Settings
вместо «+»; Success hero (крупная галочка + текст); в FigJam ромб с одним выходом — отказ идёт через овал-вход.

## Run p19 (групповые уроки)
Иконки Video/Camera, Users, Paperclip/Upload; в Filter sheet нет слота под свои фильтры (размер группы, формат);
плитка участника видеоурока (аватар + имя на цветной плитке) и панель управления звонком (микрофон, видео, чат).

## Run p24 (достижения)
Иконки Trophy, Share, Download, Snowflake; Badge card; Certificate card; Celebration hero.

## Run p25 (поддержка)
Ticket row с бейджем статуса; Status stepper; Radio row; Success hero; превью вложения с удалением;
Rating для 0–3 звёзд (0 сейчас рисует 5 жёлтых); иконки Help/Question, Paperclip/Image, Flag, Bot/Headphones.

## Run p26 (мои материалы)
Иконки Download, Play/Video, Folder, FileText, WifiOff, Trash, ExternalLink; Video player; PDF preview;
Flashcard; Material row со статусом (скачано / офлайн / удалено); общий Filter sheet (сейчас только для репетиторов).

## Run p27 (настройки)
Settings row (Switch), Radio row, Provider row (связанные аккаунты); Time picker (тихие часы); Success/Status hero;
иконки Sun/Moon, LogOut, Trash, WifiOff.

## Run p28 (расписание репетитора)
Settings/Schedule row со Switch; Radio row; иконки Video/Camera и WifiOff; Day cell «Выбран + Есть уроки»;
Segmented с выбором активного пункта; Secure note и Empty state с заменяемой иконкой.

## Run p29 (анкета и проверка репетитора)
Компонент загрузки файла (File upload: пусто / загружено / ошибка); иконки Camera, Video, Upload/Paperclip, MapPin.

## Run p32 (жалоба на урок и возврат)
Radio row (выбор причины); Status stepper (статус обращения); File upload / вложение (повтор p29);
Success/Status hero (повтор); иконки Upload, Paperclip, Image, Flag, Headphones, WifiOff.

## Run p31 (учебный план и цели ученика)
Topic/Checklist row (тема плана с отметкой; брали Lesson card); Settings row со Switch (повтор p30);
Empty state с заменяемой иконкой (повтор p28/p30); Success/Milestone hero (повтор p30).

## Run p30 (вывод заработка репетитора)
List row для финансовых операций (вместо Chat row); Settings row со Switch; Success hero; Receipt (чек) и иконки Download/Share;
Empty state с заменяемой иконкой (повтор p28).
