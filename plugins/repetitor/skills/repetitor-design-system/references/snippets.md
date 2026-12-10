# Рецепты для use_figma (v3.3.31)

Все рецепты идут ПОСЛЕ вставленных `prelude.js` + `section.js`. Переменные `screen`, `body` берутся из `const { screen, body } = await mkFlowScreen(sec, {area, code, name, when, notes, row, col, tab, under})` Рецепты дают только содержимое `body`; `row`/`col`/`code` подставь свои.
Проверено на досках «Flow examples (v3.0.0)»: 325:313, 328:325, 329:604, вход 346:1422, профиль и уведомления 353:1966.

## Пружина (прижать низ экрана)

```js
const push = body => { const s = figma.createFrame(); s.fills = []; s.name = 'push'; s.resize(10, 10);
  body.appendChild(s); s.layoutSizingVertical = 'FILL'; };   // сначала append, потом FILL
push(body);
await mk('Button', { 'Вид': 'Primary', 'Текст': 'Записаться' }, body, 'FILL');
```

## Чипы (ряд с переносом)

```js
const chips = await al('Чипы', 'HORIZONTAL', body, 8); chips.layoutWrap = 'WRAP'; chips.layoutSizingHorizontal = 'FILL';
for (const [t, s] of [['Все', 'Выбран'], ['Математика', 'Обычный'], ['Физика', 'Обычный']])
  await mk('Chip', { 'Текст': t, 'Состояние': s }, chips);
// активные фильтры: 'Состояние': 'Фильтр со снятием'
```

## Неделя (Day cell)

Только 3 комбинации; у каждой свой текст по умолчанию, его и меняем `retext`.

```js
const days = await al('Дни', 'HORIZONTAL', body); days.layoutSizingHorizontal = 'FILL'; days.primaryAxisAlignItems = 'SPACE_BETWEEN';
const DT = { 'Есть': ['Пн', '7'], 'Нет': ['Вт', '8'] };
for (const [i, [dn, dd]] of [['Пн','8'],['Вт','9'],['Ср','10'],['Чт','11'],['Пт','12'],['Сб','13'],['Вс','14']].entries()) {
  const sel = i === 2, u = sel || i % 2 ? 'Нет' : 'Есть';
  const dc = await mk('Day cell', sel ? { 'Состояние': 'Выбран', 'Уроки': 'Нет' } : { 'Уроки': u }, days);
  const [f0, f1] = sel ? ['Ср', '9'] : DT[u]; await retext(dc, f0, dn); await retext(dc, f1, dd);
}
```

## Слоты времени (Time chip)

```js
const slots = await al('Слоты', 'HORIZONTAL', body, 10); slots.layoutWrap = 'WRAP'; slots.counterAxisSpacing = 10;
slots.layoutSizingHorizontal = 'FILL';
for (const [t, s] of [['10:00','Нет'],['12:00','Да'],['15:00','Нет']]) {
  const c = await mk('Time chip', { 'Выбран': s }, slots); await retext(c, s === 'Да' ? '16:30' : '10:00', t);
}
```

## Профиль репетитора (hero + статы + Bottom bar)

```js
({ screen, body } = await mkFlowScreen(sec, { area:'Профиль', code:'A2', name:'Профиль', when:'тап по карточке', row:0, col:1 }));
const hero = await mk('Tutor hero', {}, null); screen.insertChild(screen.children.indexOf(body), hero);
await txt(body, 'Айгерим Касымова', 'H2', 'text');
await txt(body, 'Математика и ЕНТ · 7–11 класс', 'BodyM', 'muted');
const stats = await al('Статы', 'HORIZONTAL', body, 10); stats.layoutSizingHorizontal = 'FILL';
for (const [v, l] of [['4.9','рейтинг'],['128','отзывов'],['6 лет','опыт']]) {
  const sc = await mk('Stat card', { 'Значение': v, 'Подпись': l }, stats); sc.layoutSizingHorizontal = 'FILL'; }
await mk('Review card', { 'Автор': 'Мадина, 11 кл.', 'Отзыв': '...' }, body, 'FILL');
await mk('Bottom bar', {}, screen);   // в screen, после body
```

## Фильтры поверх экрана (Scrim + Filter sheet)

```js
// обычный экран: Header, Input, Tutor card ... Tab bar; оверлеи — последними
const scrim = await mk('Scrim', {}, screen); scrim.layoutPositioning = 'ABSOLUTE'; scrim.x = 0; scrim.y = 0;
const sheet = await mk('Filter sheet', {}, screen); sheet.layoutPositioning = 'ABSOLUTE'; sheet.x = 0; sheet.y = 236;
```

## Пустой результат

```js
await mk('Input', { 'Вид': 'Поиск с фильтром', 'Текст': 'Химия, онлайн' }, body, 'FILL');
// чипы активных фильтров: 'Фильтр со снятием'
const es = await mk('Empty state', { 'Вид': 'Пусто' }, body, 'FILL');
push(body);
await mk('Button', { 'Вид': 'Secondary', 'Текст': 'Сбросить фильтры' }, body, 'FILL');
```

## Чаты

```js
const h = await mk('Header', { 'Вид': 'Раздел' }, body, 'FILL'); await retext(h, 'СООБЩЕНИЯ', 'ЧАТЫ');
await mk('AI chat card', {}, body, 'FILL');
const c1 = await mk('Chat row', { 'Непрочитано': 'Да' }, body, 'FILL');
await retext(c1, 'DB', 'АК'); await retext(c1, 'Daniel', 'Айгерим Касымова'); await retext(c1, 'Great', 'Отправила разбор ДЗ…');
// диалог (tab: null): Header Чат → Date divider → Message (Я / Собеседник) → Typing / File message → push → Composer
const m = await mk('Message', { 'Отправитель': 'Я' }, body, 'FILL'); await retext(m, 'Да, давайте', 'Объясни log₂(x+1) = 3');
push(body); await mk('Composer', { 'Подсказка': 'Спросить Нурика' }, body, 'FILL');
```

## Оплата

```js
await mk('Header', { 'Вид': 'Назад' }, body, 'FILL');
await txt(body, 'Оплата', 'H2', 'text');
await mk('Booking tutor', { 'Цена': '5 000 ₸' }, body, 'FILL');
await txt(body, 'Способ оплаты', 'H3', 'text');
await mk('Payment option', { 'Выбран': 'Да' }, body, 'FILL');
const po = await mk('Payment option', { 'Выбран': 'Нет' }, body, 'FILL'); await retext(po, 'Apple Pay', 'Visa'); await retext(po, 'Быстро, без ввода карты', '•••• 1234');
await mk('Order summary', {}, body, 'FILL');   // суммы и предмет — только retext, сверить со сценарием
push(body);
await mk('Secure note', { 'Текст': 'Оплата защищена' }, body, 'FILL');
await mk('Button', { 'Вид': 'Primary', 'Текст': 'Оплатить 5 000 ₸' }, body, 'FILL');
```

## Вход по email и ошибки

```js
({ screen, body } = await mkFlowScreen(sec, { area:'Вход', code:'A1', name:'Вход', when:'открыл приложение', row:0, col:0 }));
await txt(body, 'С возвращением!', 'H1', 'text');
const em = await mk('Text field', { 'Метка': 'Email', 'Иконка': 'Mail', 'Показать подсказку': false }, body, 'FILL');
await mk('Password field', { 'Метка': 'Пароль', 'Показать подсказку': false }, body, 'FILL');
await mk('Link', { 'Текст': 'Забыли пароль?', 'Вид': 'Акцент' }, body);
await mk('Checkbox', { 'Текст': 'Запомнить меня', 'Выбран': 'Да' }, body);
push(body); await mk('Button', { 'Вид': 'Primary', 'Текст': 'Войти' }, body, 'FILL');
await mk('Or divider', { 'Текст': 'или' }, body, 'FILL');
// неверный email: Состояние Ошибка + текст ошибки в подсказке
const bad = await mk('Text field', { 'Метка': 'Email', 'Иконка': 'Mail', 'Состояние': 'Ошибка', 'Показать подсказку': true }, body, 'FILL');
// Иконка = левая иконка поля (Mail/Phone/Calendar…); Alert справа Ошибка рисует сама, 'Alert' слева даст двойную иконку
// Ошибка уже содержит 'aigerim@mail' и 'Проверьте адрес: нет домена после точки'; меняй через retext(bad, 'aigerim@mail', …)
// неверный пароль: Password field Состояние Ошибка + Error banner сверху формы
await mk('Error banner', { 'Заголовок': 'Неверный пароль', 'Текст': 'Осталось 2 попытки' }, body, 'FILL');
// код из письма: 4 OTP cell (gap 10) + Resend code (Таймер → Доступно)
await mk('Resend code', { 'Состояние': 'Таймер' }, body);
// новый пароль: Password field + Password strength сразу под ним
await mk('Password strength', { 'Уровень': 'Средний' }, body, 'FILL');
```

## Профиль: редактирование и Toast

```js
await mk('Avatar', {}, body);
await mk('Text field', { 'Метка': 'Имя', 'Иконка': 'User', 'Показать подсказку': false }, body, 'FILL');
// подсказки выключай, если экран переполнен (контент > 804)
const t = await mk('Toast', { 'Тип': 'Успех', 'Закрыть': true }, body, 'FILL');
await retext(t, 'Запись подтверждена', 'Профиль сохранён'); await retext(t, 'Урок 12', 'Изменения видны репетиторам');
// меню профиля: иконка по смыслу строки
const m = await mk('Menu row', { 'Значение': 'Есть', 'Иконка': 'Book' }, body, 'FILL');
await retext(m, 'Избранные', 'Мои уроки'); await retext(m, '4', '12');
```

## Уведомления

```js
const sg = await mk('Segmented', {}, body, 'FILL');   // Все / Непрочитанные
await mk('Notification row', { 'Заголовок': 'Урок через 1 час', 'Описание': 'Математика с Айгерим К.', 'Время': '15 мин назад', 'Непрочитано': 'Да' }, body, 'FILL');
await mk('Notification row', { 'Непрочитано': 'Нет' }, body, 'FILL');
// пусто: mk('Empty state', { 'Вид': 'Пусто' }) + retext заголовка
```

## Отмена или перенос урока (Dialog)

```js
const scrim = await mk('Scrim', {}, screen); scrim.layoutPositioning = 'ABSOLUTE'; scrim.x = 0; scrim.y = 0;
const dl = await mk('Dialog', { 'Вид': 'Опасный' }, screen); dl.layoutPositioning = 'ABSOLUTE';
dl.x = 20; dl.y = (844 - dl.height) / 2;
await retext(dl, 'Выйти из аккаунта?', 'Отменить урок?'); await retext(dl, 'Чтобы снова войти', 'Урок 12 декабря в 16:30 с Айгерим К.');
const [b1, b2] = dl.findAll(n => n.type === 'INSTANCE' && n.name === 'Button');  // вложенные кнопки
b1.setProperties({ 'Текст#265:0': 'Отменить урок' }); b2.setProperties({ 'Текст#265:0': 'Не отменять' });
// Вид=Обычный: retext 'Отменить урок?', 'Урок 12'
// перенос: обычный экран с Radio (причина) + Day cell + Time chip, Button Primary «Перенести»
```

## Отзыв (Rating)

```js
await txt(body, 'Как прошёл урок?', 'H2', 'text');
await mk('Rating', { 'Оценка': '4' }, body);
// Оценка есть только 0/4/5: для 1–3 звёзд покажи число текстом рядом
const c = await mk('Text field', { 'Метка': 'Комментарий', 'Иконка': 'Message', 'Показать подсказку': false }, body, 'FILL');
await retext(c, 'aigerim@mail.kz', 'Расскажите, что понравилось');
push(body); await mk('Button', { 'Вид': 'Primary', 'Текст': 'Отправить отзыв' }, body, 'FILL');
```

## После сборки

```js
await pairAll(sec);   // справа от каждого Dark-экрана его Light-копия (x+415)
// затем link(...) для всех стрелок, потом fit(sec)
fit(sec);
return { section: sec.id };
```
Затем `audit.js` (ROOT = id секции) и скриншот секции.
