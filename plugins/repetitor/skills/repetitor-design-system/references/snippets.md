# Сниппеты для use_figma (v1.1.0)

Копируй в начало скрипта. Весь код рассчитан на `use_figma` (top-level await, `return`). ID переменных и стилей см. `tokens.md`.

## Хелперы

```js
const V = id => figma.variables.getVariableByIdAsync('VariableID:' + id);
const bindFill = (n, v) => { n.fills = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; };
const bindStroke = (n, v, w = 1) => { n.strokes = [figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', v)]; n.strokeWeight = w; };
const bindNum = (n, field, v) => n.setBoundVariable(field, v); // 'paddingLeft','paddingTop','itemSpacing','topLeftRadius'...
const style = (t, hash) => t.setTextStyleIdAsync('S:' + hash + ',');           // hash из tokens.md
const propKey = (inst, name) => Object.keys(inst.componentProperties).find(k => k.startsWith(name + '#'));
const setProp = (inst, name, val) => inst.setProperties({ [propKey(inst, name)]: val });
// шрифты перед любым текстом
await figma.loadFontAsync({family:'Inter', style:'Regular'});
await figma.loadFontAsync({family:'Inter', style:'Semi Bold'});
await figma.loadFontAsync({family:'Inter', style:'Bold'});
```

## Текст со стилем и цветом

```js
const mkText = async (name, chars, hash, colorVar) => {
  const t = figma.createText(); t.name = name; t.characters = chars;
  await style(t, hash); bindFill(t, colorVar); return t;
};
```

## Карточка-панель (контейнер без компонента)

Если готового компонента нет (блок «Итого», карточка курьера, информационная панель), допустим контейнер из токенов. Это единственное исключение из правила 4: только контейнер, содержимое по-прежнему из компонентов и текстовых стилей.

```js
const card = figma.createAutoLayout('VERTICAL');
card.name = 'card';
bindFill(card, await V('1:48'));            // surface/card
bindStroke(card, await V('1:50'));          // border/default
for (const f of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bindNum(card, f, await V('1:78')); // radius/16
for (const f of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) bindNum(card, f, await V('1:70'));            // space/16
bindNum(card, 'itemSpacing', await V('1:68'));                                                                            // space/8
parent.appendChild(card); card.layoutSizingHorizontal = 'FILL';
```

Прозрачные служебные контейнеры (`createAutoLayout` без назначения): сразу `frame.fills = []`.

## Экземпляр варианта

```js
const set = await figma.getNodeByIdAsync('2:137');                       // Button
const v = set.children.find(c => c.name === 'Type=Primary, State=Default, Size=L');
const btn = v.createInstance(); parent.appendChild(btn); btn.layoutSizingHorizontal = 'FILL';
setProp(btn, 'Label', 'Войти');
```

Для одиночного компонента (Header, TutorCard, ListRow) берут `getNodeByIdAsync(id)` и `createInstance()`.

## Переопределение вложенного текста / иконки

```js
inst.findOne(n => n.name === 'initials').characters = 'МГ';       // шрифт Inter загружен выше
inst.findOne(n => n.name === 'icon-action').swapComponent(await figma.getNodeByIdAsync('1:114'));
```

## Тёмная версия экрана

```js
const theme = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:1:39');
const dark = screen.clone(); dark.name = screen.name.replace('Light', 'Dark'); dark.y = screen.y + screen.height + 56;
dark.setExplicitVariableModeForCollection(theme, '1:2');
```

## Аудит после сборки (правило 11)

Запусти на корневом кадре экрана, ожидай `unboundFills: [], textNoStyle: [], small: []`.

```js
const root = await figma.getNodeByIdAsync('ID_ЭКРАНА');
const unboundFills = [], textNoStyle = [], small = [];
const all = root.findAll(() => true);
for (const n of all) {
  if (n.type === 'TEXT' && !n.textStyleId) textNoStyle.push(n.id);
  if ('fills' in n && Array.isArray(n.fills) && n.type !== 'INSTANCE' && n.fills.some(f => f.type === 'SOLID' && f.visible !== false)) {
    if (!n.fills.every(f => f.boundVariables && f.boundVariables.color)) unboundFills.push(n.id);
  }
  if (n.type === 'INSTANCE' && n.name.startsWith('Button') && n.height < 44) small.push(n.id);
}
return { total: all.length, unboundFills, textNoStyle, small };
```

Узлы внутри экземпляров компонентов уже привязаны в самом компоненте. У векторов иконок цвет в обводке (`strokes`), он привязан в компоненте.
