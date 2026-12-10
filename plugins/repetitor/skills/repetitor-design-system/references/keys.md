# Components v3.3.33 — «Пластилин 2.0» (62 + 3 служебных)

## Flow service (page «_service» 435:2, added in 3.2.0; only for flow sections, not inside screens)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Heading | 435:12 | Size=XL/L/M, Заголовок, Текст, Показать текст (bool) | XL: section title; L: row title, resize 805 (пара Dark+Light); M: screen label «код · имя» + «Когда: …», resize 480 | |
| Note | 435:13 | Текст | resize 320 | under the screen, 32 below, 12 apart |
| Arrow | 436:3 | text.characters = label | connector | clone only, never create; see arrows.md |

Create with `mk('Name', {prop: value}, parent, 'FILL')` from prelude.js. Variant props use plain names
(`Вид`, `Состояние`...), text props are matched by name prefix (`Текст` → `Текст#265:0`).
Texts WITHOUT a property: `retext(inst, 'old start', 'new text')`. Sizes are default W×H.
setProperties on an instance that already has overridden texts keeps those texts: retext AFTER switching the variant, from the new variant's defaults.

## Navigation and buttons (page «Навигация» 264:2, «Кнопки» 265:2)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Tab bar | 264:101 | Вкладка=Главная/Поиск/Чаты/Мои уроки/Профиль | 390×98 | always last child of screen; подпись (TEXT) есть только у активной вкладки, у «Мои уроки» это «Уроки» → на странице «Продукт · …» ловит foreignText: другой продукт = swapComponent иконок + retext активной подписи |
| Status bar | 264:107 | — | 390×40 | always first child of screen |
| Header | 268:226 | Вид=Назад/Раздел/Приветствие/Чат | 350×44 | Назад = only arrow (title is a separate H2 below); Раздел: retext 'СООБЩЕНИЯ'; Приветствие: 'Привет, Алия', 'Алматы…', 'АН'; Чат: 'Айгерим Касымова', 'онлайн', 'АК'. Раздел has a built-in «+» icon-btn that cannot be hidden in an instance: where «+» makes no sense use Вид=Назад + H2 title |
| Button | 265:14 | Текст, Вид=Primary/Secondary/Ghost | 350×60 | one Primary per screen |
| Icon button | 265:57 | Иконка (ICON name), Вид=Круглая 44/Фильтр 56 со счётчиком | 44×44 | |

## Inputs and selection (page 266:2)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Input | 266:43 | Текст, Вид=Поиск с фильтром/Поиск/Телефон | 350×56 | |
| OTP cell | 266:81 | Состояние=Заполнена/Активна/Пустая | 80×64 | text only in Заполнена (retext '4'); Активна/Пустая have NO text layer. 4 in a row, gap 10 (6 cells do not fit 350: use 4) |
| Chip | 266:110 | Текст, Состояние=Обычный/Выбран/Фильтр со снятием | hug×38 | row: HORIZONTAL gap 8, wrap |
| Segmented | 266:155 | Пунктов=2/3 | 350×48 | retext 'Онлайн', 'У репетитора'; Пунктов=3: 'Все', 'Репетиторы', 'ИИ'. Активен всегда 1-й пункт (свойства нет): нужен другой активный — Chips |
| Switch | 266:197 | Вкл=Да/Нет | 52×32 | |
| Radio | 266:222 | Выбран=Да/Нет | 24×24 | |
| Range slider | 266:241 | — | 350×28 | |

## Cards (page 270:2)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Tutor card | 270:18 | Имя, Предметы, Цена | 350×212 | retext 'АК' (initials), '4.9 · 128'; colour in a list: tint(card, i) |
| Next lesson | 270:59 | Когда, Урок | 350×139 | Когда (левая метка, default 'ЗАВТРА · 18:00') и Урок (строка предмет · имя, default 'Английский с Daniel') — только свойствами: `mk('Next lesson',{'Когда':…,'Урок':…})` (суффикс `#270:3` mk подставит сам), retext их не меняет. Отдельно retext правую плашку 'через 21 ч' (согласуй с Когда), инициалы 'DB', 'Zoom · 60 минут', 'Войти' |
| Feature tile | 270:96 | Вид=ИИ-репетитор/Серия | 169×160 | two in a row, gap 12. Defaults: ИИ-репетитор = 'ИИ-репетитор', 'Ответит даже в 2 ночи'; Серия = '12', 'дней подряд без пропусков' — retext both texts. Серия: first text is Number/XL 48 px, only a 1–3 char number fits; for a word use ИИ-репетитор |
| Section header | 270:124 | Заголовок, Ссылка | 350×21 | |
| Results bar | 270:146 | Количество | 350×20 | |
| Avatar | 270:187 | Размер=32/36/40/44/52/72/96 | | retext 'ДС'; default fill is accent4 (mint): on a mint/accent4 or tutor-card background set fill pill + text pillTx |
| Stat card | 270:217 | Значение, Подпись | 110×69 | three in a row, gap 10. Value ≤8 characters (e.g. «185K ₸», «4,9»): longer values overflow the card |
| Review card | 270:243 | Автор, Отзыв | 350×110 | retext 'ДС' (инициалы), '5.0' (оценка) |
| Booking tutor | 270:274 | Цена | 350×68 | retext 'Айгерим Касымова', 'Пробный урок · 30…'. Avatar initials are hardcoded «АК»: `retext(card,'АК',<initials>)` |
| Order summary | 270:311 | — | 350×180 | 9 default texts: 'АК', 'Пробный урок · математика', 'Ср, 9 декабря, 16:30 · Zoom', 'Урок, 30 минут', '2 500 ₸', 'Сервисный сбор', '0 ₸', 'Итого', '2 500 ₸'. '2 500 ₸' is there twice: retext by index (`findAll(n=>n.type==='TEXT')[8]` = total), replace all 9 |
| Payment option | 270:358 | Выбран=Да/Нет | 350×72 | Да: 'Kaspi Gold', '•••• 4417'; Нет: 'Apple Pay', 'Быстро, без ввода карты' (retext по этим строкам) |
| Booking details | 270:403 | — | 350×138 | 4 ряда: retext 'Ср, 9 декабря', '16:30–17:00', 'Онлайн · Zoom', 'Оплачено', '2 500 ₸' (подписи 'Дата', 'Время', 'Формат' тоже retext) |
| Bottom bar | 270:433 | — | 390×105 | price + CTA; put OUTSIDE body, before Tab bar or instead of it; retext '5 000 ₸', 'Записаться' и третий текст 'за 60 минут' (иначе он останется) |

## Schedule (page 272:230)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Day cell | 272:246 | Состояние=Обычный/Выбран, Уроки=Есть/Нет | 45×68 (7 in a row) | only 3 combos: Обычный+Есть, Обычный+Нет, Выбран+Нет (Выбран needs Уроки=Нет); texts per variant 'Пн'/'7', 'Вт'/'8', 'Ср'/'9' |
| Time chip | 272:277 | Выбран=Нет/Да | 80×38 | retext '10:00' (Да variant says '16:30'; single text, retext picks it anyway) |
| Month switcher | 272:301 | Месяц | 350×44 |
| Lesson card | 273:280 | Вид=Ближайший/Обычный | 350×92. Ближайший: retext '16:30', 'сегодня', 'Математика', 'Айгерим Касымова · Zoom', 'Войти'. Обычный: '18:00', '30 мин', 'Английский', 'Daniel Brooks · Zoom'. Поле времени 64 px: до 5 знаков ('10/10', не '10 / 10') |
| Mini stat | 273:319 | Вид=Обычный/Акцент | 110×65. Defaults: Обычный = '12', 'уроков'; Акцент = '5', 'дней подряд' — retext both texts in every variant |

## Chat (page 273:2)
| Name | id | Props | Size |
|---|---|---|---|
| Chat row | 273:23 | Непрочитано=Да/Нет | 350×52. Default texts differ per variant: Да = 'DB', 'Daniel Brooks', 'Great job today! Homework is in the file', '14:20', '2'; Нет = 'МЕ', 'Мадина Ержанова', 'Вы: Спасибо, до встречи!', 'вчера'. Retext by the default of the variant you use |
| AI chat card | 273:60 | Имя, Сообщение | 350×88 |
| AI intro card | 273:85 | Характер, Описание | 350×86 |
| Message | 273:112 | Отправитель=Собеседник/Я | 350×87. Defaults: Собеседник = 'Здравствуйте! Посмотрела ваш пробный тест. Начнём с логарифмов?'; Я = 'Да, давайте! Можно домашку заранее?'. Fixed height: after a long retext set `inst.counterAxisSizingMode = 'AUTO'` or the text is clipped |
| File message | 273:139 | Файл, Размер | 350×68 |
| Date divider | 273:163 | Дата | 350×16 |
| Typing | 273:183 | — | 350×40 |
| Composer | 273:212 | Подсказка | 350×56 (always inside body, appended after the messages, as in snippets.md) |

## Profile (page 274:230)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Profile row | 274:237 | Имя, Подпись | 350×72 | аватар: FRAME `avatar` → `tint(row.findOne(n => n.name === 'avatar'), i)`; инициалы (default 'АН') меняются только retext |
| Balance card | 274:262 | Заголовок, Значение, Кнопка | 350×100 | Значение короткое (≤8 знаков, напр. «5 из 8»), иначе упирается в кнопку |
| Progress card | 274:287 | Цель, Процент | 350×72. Fill width does NOT follow «Процент» (default 72% = 216 of 318 px; resize is ignored in an instance). Set it: `const bar = inst.findOne(n => n.name === 'progress'); bar.children[0].layoutSizingHorizontal = 'FILL'; bar.paddingRight = Math.round(bar.width * (1 - pct / 100));` (read `bar.width` only AFTER the instance got its final width, e.g. after `layoutSizingHorizontal = 'FILL'` on the card in its parent; else it is the 318 px default) |
| Menu row | 274:319 | Иконка (ICON name), Значение=Есть/Нет | 350×40, retext 'Избранные' (match by startsWith, no '…'), '4' (Значение=Нет: только 'Помощь'); pick an icon that matches the text |
| Tutor hero | 274:364 | Статус | 390×250 — put directly in screen (full width), not in body. Has NO name: add H2 name + Body/M muted subtitle + 3 Stat cards at top of body. Has a built-in Content/Heart button top right: use it for «в избранное», do not add a second heart. Avatar initials are hardcoded «АК»: `retext(hero,'АК',<initials>)` |
| Secure note | 274:397 | Текст | 350×16 | текст HUG в одну строку: длиннее ~40 знаков вылезает за край. Длинный: `t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT'`. Иконка Lock фиксирована |

## States and overlays (page 277:230)
| Name | id | Props | Size |
|---|---|---|---|
| Skeleton | 277:240 | Вид=Карточка/Строка | 350×88 |
| Empty state | 277:281 | Вид=Пусто/Нет сети | 350×249, retext 'Никого не нашли', 'Очно по китайскому…' (Вид=Нет сети: 'Нет соединения', 'Проверьте интернет…'). Fixed height 249: after a long retext set `inst.primaryAxisSizingMode = 'AUTO'` (inside a vertical auto-layout body also `inst.layoutSizingVertical = 'HUG'`) or the text is clipped. Иконка фиксирована (Search / нет сети): другая иконка — собери свой блок |
| Error banner | 277:322 | Заголовок, Текст | 350×89 |
| Filter sheet | 277:382 | — | 390×608, absolute at bottom (y=236) over Scrim. Только фильтры репетиторов (цена, предмет, рейтинг); для других фильтров собери шит из Chip / Switch / Link / Button поверх Scrim |
| Scrim | 277:436 | — | 390×844, absolute (x=0,y=0) |
| Page dots | 277:455 | — | 52×8 |
| Onboarding art | 277:489 | — (демо-тексты: инициалы, имя, рейтинг, отзывы, 2 строки, 2 наклейки; другой продукт: retext ВСЕ 8: 'АК', 'Айгерим К.', '4.9', '· 128 отзывов', 'ИИ-репетитор', 'Объяснит задачу в 2 ночи', 'IELTS 7.5', 'ЕНТ 130+') | 350×360 |

## Forms: login and account (page 266:2, added in 3.1.0)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Text field | 338:80 | Метка, Показать подсказку (bool), Иконка (ICON name), Состояние=Обычное/Фокус/Ошибка/Успех/Disabled | 320×111 → FILL | default texts by Состояние: Обычное/Фокус 'aigerim@mail.kz' + 'Отправим код…'; Ошибка 'aigerim@mail' + 'Проверьте адрес: нет домена после точки'; Успех hint 'Почта подтверждена'; Disabled hint 'Почту нельзя изменить'. retext from THESE strings |
| Password field | 338:160 | Метка, Показать подсказку (bool), Состояние=Скрыт/Показан/Ошибка | 320×111 → FILL | hint retext 'Минимум 8 символов' |
| Link | 340:116 | Текст, Вид=Акцент/Приглушённая | hug | 'Забыли пароль?', 'Зарегистрироваться' |
| Checkbox | 340:142 | Текст, Выбран=Да/Нет | hug | 'Запомнить меня', consent |
| Or divider | 340:170 | Текст, Вид=С текстом/Линия | 350×18 | between email form and phone/social login |
| Resend code | 340:198 | Состояние=Таймер/Доступно | hug | under OTP cells; retext 'Отправить код снова че…' to change the timer |
| Password strength | 340:241 | Уровень=Слабый/Средний/Надёжный | 320×33 → FILL | right under the new-password field |
| Rating | 340:309 | Оценка=0/4/5 only (no 1–3) | 192×32 | review screen; for 1–3 stars show the number as text. WARNING: Оценка=0 still shows 5 filled yellow stars (only stroke is muted) — for 0 / unrated show text «Нет оценки» or the stars at opacity 0.3, never Оценка=0 as is |

## Feedback (page 277:230, added in 3.1.0)
| Name | id | Props | Size | Notes |
|---|---|---|---|---|
| Toast | 342:122 | Закрыть (bool), Тип=Успех/Ошибка/Инфо | 350×67 | texts only via retext; default texts DIFFER per Тип: Успех 'Запись подтверждена' / 'Урок 12 декабря в 16:30', Ошибка 'Не удалось отправить' / 'Проверьте интернет и повторите', Инфо 'Код отправлен' / 'Проверьте почту aigerim@mail.kz'; put above Tab bar or absolute at top. NO action button: for «Отменить» put it in the 2nd text ('Нажмите, чтобы отменить') |
| Dialog | 342:185 | Вид=Обычный/Опасный | 350×335 | over Scrim, absolute and centred; Обычный: retext 'Отменить урок?', 'Урок 12 декабря…'; Опасный: retext 'Выйти из аккаунта?', 'Чтобы снова войти…'; 2 кнопки = вложенные Button: `setProperties({ 'Текст#265:0': '…' })` |
| Notification row | 342:238 | Заголовок, Описание, Время, Непрочитано=Да/Нет | 350×108 | list on the «Уведомления» screen |

## Publish keys (only for importComponentByKeyAsync from ANOTHER file; in this file use mk())
Tab bar 8a2ecb235575118c36937f0ae35fe271cf07d2cb · Status bar 6ea2182185e480e2480c128ad326e95d2ebb4dd5 ·
Header 6db59aa65593132ff770bf6b524f435649f96cec · Button a5d25fae9cfa1d3917489470e1e30f16deda62c1 ·
Icon button 62488bf3c974c9b8262b4b8c55ade345a2cbbbd7 · Input ea8e71f9f4a829816a4a5538aa9568ce65cbeebf ·
OTP cell aa083f5d08d947cac0bc7cb1134f8f4ec8b4c637 · Chip 875093a68413fa1a9612e183e4c4de6f34b25ea1 ·
Segmented c49a48fc5ecc3cdf6ec79fd523589ac02a6a5a4b · Switch 4e522b7e3a3466180b4539f85c1554eaf15181f9 ·
Radio bea48d5412b4acdeba90af6d56eb81fef0057dc7 · Range slider 38f0aa23fbd2cb849c597c237b65a35003519055 ·
Tutor card c2d4a74b1a260fcb501bac18e2e19622d75cc333 · Next lesson 8364eda6613dcc5bb92a11bd50d115a412a8fadc ·
Feature tile b62fd538a2cc8c8be70a5bfca74e4ce6b7eac476 · Section header 5ad090a29a7467524f307c0d0805e6a0cf679454 ·
Results bar 5e178eddfdf483bd2112888bf86b51eb5e1050ed · Avatar 8ebf850a8c215405a03cb90aaf2dcb31da168108 ·
Stat card c594abbe11fed6bee25541fe0046882e1d690df7 · Review card f99690ef0b69c0c03511f1087a0cc4e7ee7f187b ·
Booking tutor e1ee6c824a1c48788df7046eca15bbf8aebf2327 · Order summary 73bff8dadaf08dfbbfd623351c408c263ca68c2f ·
Payment option 81b0291157c99c4ef805683449fc61c207a76bb9 · Booking details ffaf56659c7511c02f11043ffcbc28843e52ccd6 ·
Bottom bar 511293a181ec94fb1c67d95b342b0a3cc1de0be0 · Day cell e73a404d81182c93d9f472a5fc5eb7ac9fc921ae ·
Time chip c7033b3c37114e8d45ee09e7edadc931c6310ad3 · Month switcher 4acd919cfeacc7e3dbc67f45781e4783c8c14047 ·
Lesson card e525db0ed72f3fde3515392d324a30916e081af8 · Mini stat f585229fb1dd0fde8865664129102ca172d96a9a ·
Chat row 280bfc88ecb88ef5d0e64bb6dcd5d2e25cf60cc4 · AI chat card 28e20873e1ea30ad28a044b8c262dae44ded2cf3 ·
AI intro card a6f7186a982b5575f4f09d07cdb97954b041f4b3 · Message b2cd9ebd3122785495f33ea8c260a026cebbdf3b ·
File message 04aa8a166b9599dc95f8231947969ffb302354ef · Date divider 98630ea6069534fdbbe6fed05531642643eaef3f ·
Typing 77e290f28a8e20f7cb3dc87a668fa64e1ebd9d49 · Composer 55c356843fd52dd1283812aefbf0ef27e852feb6 ·
Profile row 144a7b114b4a7b0f4f1d5f2c2a22defb49b541c3 · Balance card 32f95e8aed232334f7077d71947ac9323ee858dc ·
Progress card d7f68d06ac16f39fbf46d99304a44c2f0462ae0b · Menu row 6a145436dfec01edad746cf9108ed2349ca2713d ·
Tutor hero 8739daadcda77f80f616b684cd402305a75ddeb4 · Secure note dfe2a85e06e4f23f54983615424e1494a6a82a7c ·
Skeleton 19fdea172c8e7b928bfd1fb58b25d6931350cd47 · Empty state 9bd64551ef66433c2c5aa6c070e32b12d183e5ec ·
Error banner be175a5b18655bab35e1140e0d15d4d472bad1cd · Filter sheet 0172a9e8be3a6380f2c779af4499c9116d6b85d3 ·
Scrim d057ce13c984c4d19bafc2ca2114d11dc3d7c61a · Page dots 5e00648d306fd9c67d11b4d0580f3a1f8e39ec38 ·
Onboarding art 2425fd23609f97793512b9c2ac242b802873d3f1 ·
Text field 4da4fc362c2cbdc55209c0ac50fe76db837097e0 · Password field 573e43ec122433296e68b7e0e195cf84e1b47006 ·
Link 96670b7d4ef8565c8f15654fb84555063ecf04e5 · Checkbox 2212a263aebeb135243d3dd369a50dfbaf12f6fa ·
Or divider 1bae3268fde8c42be3280e39f98bdadebd2a1e78 · Resend code 518c02daca6623c514c2def97738cb83bca439cf ·
Password strength 8d033dab4780924cb170ee2d5c56d18fa978e01e · Rating df8757eacfe4c7a12ace9a2c77bea37ca4400a7d ·
Toast 6105198c8b02d30d9ace4e9d7bf4a5a784738931 · Dialog 9053be6de49048272dc1e807ee79a0d5e340824b ·
Notification row 17f6d760ab2a9fed1736a5d0219a9e1cc2e19ae3
