# Схема экранов в FigJam

Рисуй через `generate_diagram`, тип `flowchart LR`. Перед вызовом загрузи скилл `figma-generate-diagram` (в Claude Code: `figma:figma-generate-diagram`).
Одна схема на фичу.

| Фигура | Значение | В Mermaid |
|---|---|---|
| Овал | начало или конец сценария | `start(["Открыл приложение"])` |
| Прямоугольник | экран, всегда с кодом | `a1["A1 · Профиль репетитора"]` |
| Ромб | условие или решение системы, не экран | `paid{"Оплата прошла?"}` |
| Параллелограмм | внешнее событие: пуш, SMS, почта | `push[/Пуш: урок через час/]` |
| Рамка | ряд: один сценарий | `subgraph laneA ["A · Выбор времени"]` |
| Стрелка с подписью | действие пользователя | `a1 -->|"Записаться"| a2` |

## Правила

1. Ряд = subgraph: id `laneA`, `laneB`; заголовок «A · Название». Ряды в порядке пути пользователя.
2. Экран = прямоугольник `a1["A1 · Название"]`. Код и название как в brief.md.
3. Условие или решение системы = ромб без кода. В ромбе одно-два коротких слова с «?», каждое слово до 9 знаков вместе с «?» («Есть слоты?», «Оплата ОК?», «Принят?»): ромб в FigJam узкий (200 px), слово длиннее рвётся посередине («Подтвердил?» → «Подтверд / ил?»).
4. Начало и конец = овал. Пуш, SMS, почта = параллелограмм.
5. Каждая стрелка между экранами подписана действием пользователя его словами. Переход без действия
   (делает система) без подписи. Выходы ромба подписаны «да» / «нет».
6. Ветки и исключения идут после основного пути того же ряда.
7. id узлов латиницей в camelCase. Не `end`, `graph`, `subgraph`.
8. Без эмодзи, HTML и `\n` в подписях. Подписи с символами в кавычках.
9. После генерации сверь узлы с таблицей экранов в brief.md и впиши ссылку на доску в раздел «Схема».
10. Все узлы, включая старт, финиш и ромбы, лежат внутри какого-то ряда. `generate_diagram` раскидывает ряды
    влево и вправо (`flowchart TB` и `direction LR` не помогают), поэтому сразу после генерации поставь их
    друг под другом одним вызовом `use_figma` (FigJam) и сделай скриншот доски:
    ```js
    const lanes = figma.currentPage.children
      .filter(n => n.type === 'SECTION' && /^[A-Z] · /.test(n.name))
      .sort((a, b) => a.name.localeCompare(b.name));
    const ids = lanes.map(s => new Set(s.findAll(() => true).map(n => n.id)));
    const lane = id => ids.findIndex(set => set.has(id));
    const cons = figma.currentPage.findAll(n => n.type === 'CONNECTOR');
    const par = [], px = [];                 // узел-родитель ряда: самый левый вход из ряда выше
    for (const [i] of lanes.entries()) for (const c of cons) {
      const a = c.connectorStart.endpointNodeId, b = c.connectorEnd.endpointNodeId;
      if (a && b && lane(b) === i && lane(a) >= 0 && lane(a) < i) {
        const x = (await figma.getNodeByIdAsync(a)).absoluteBoundingBox.x;
        if (par[i] == null || x < px[i]) { par[i] = a; px[i] = x; }
      }
    }
    const x0 = Math.min(...lanes.map(s => s.x)); let y = Math.min(...lanes.map(s => s.y));
    for (const [i, s] of lanes.entries()) {  // ряд под родителем; ранние соседи по родителю правее на 320
      const sib = lanes.map((_, k) => k).filter(k => par[k] && par[k] === par[i]);
      // x родителя читаем сейчас: его ряд уже сдвинут выше (px[] устарел)
      const pxNow = par[i] ? (await figma.getNodeByIdAsync(par[i])).absoluteBoundingBox.x : 0;
      s.x = par[i] ? pxNow - 80 + (sib.length - 1 - sib.indexOf(i)) * 320 : x0;
      s.y = y; y += s.height + 120;
    }
    cons.filter(c => c.parent.type !== 'SECTION').forEach(c => { c.connectorLineType = 'STRAIGHT'; });
    return lanes.map(s => s.id);
    ```
    Ряд-ветка встаёт под свой узел-родитель (без длинных диагоналей). Если у родителя несколько рядов-веток, последний
    стоит прямо под ним, а ранние сдвинуты вправо, чтобы прямая стрелка к нижнему не шла поверх верхнего.
    Стрелки между рядами скрипт делает прямыми (ломаные `ELBOWED` путаются ещё сильнее).
11. В ряд входит одна стрелка из других рядов: от узла-родителя. Любой другой переход в этот ряд рисуй
    овалом-входом внутри ряда: `d0(["из A3: открыл напоминание"])` --> `d1`. Длинная прямая через
    чужие ряды и узлы запрещена. Подпись стрелки 1-2 коротких слова, не длиннее 10-11 знаков («Продлить», «Нет сети»),
    иначе она ложится на узел: зазор между узлами в ряду около 75 px (13 знаков уже касаются, проверено p18). Стрелка в финальный овал без подписи.
    После раскладки (правило 10) проверь, что прямые не режут чужие узлы:
    ```js
    const box = n => n.absoluteBoundingBox;
    const shapes = figma.currentPage.findAll(n => n.type === 'SHAPE_WITH_TEXT');
    const hit = (p, q, b) => { for (let t = 0.05; t < 0.96; t += 0.05) {   // точки на отрезке p→q
      const x = p.x + (q.x - p.x) * t, y = p.y + (q.y - p.y) * t;
      if (x > b.x && x < b.x + b.width && y > b.y && y < b.y + b.height) return true; } return false; };
    const c0 = b => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
    const bad = [], segs = [];
    // только стрелки между рядами (как в п.10): внутри ряда они ELBOWED и идут по краю, не по прямой
    for (const c of figma.currentPage.findAll(n => n.type === 'CONNECTOR' && n.parent.type !== 'SECTION')) {
      const a = c.connectorStart.endpointNodeId, z = c.connectorEnd.endpointNodeId;
      if (!a || !z) continue;
      const p = c0(box(await figma.getNodeByIdAsync(a))), q = c0(box(await figma.getNodeByIdAsync(z)));
      const name = (c.text && c.text.characters) || a + '→' + z;
      segs.push({ a, z, p, q, name });
      for (const s of shapes) if (s.id !== a && s.id !== z && hit(p, q, box(s)))
        bad.push(name + ' режет ' + s.text.characters);
    }
    // стрелка × стрелка (проверено p20: одна настоящая находка, ложных нет)
    const cr = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    for (const s of segs) for (const t of segs) if (s.a < t.a && ![t.a, t.z].includes(s.a) && ![t.a, t.z].includes(s.z)
      && cr(s.p, s.q, t.p) * cr(s.p, s.q, t.q) < 0 && cr(t.p, t.q, s.p) * cr(t.p, t.q, s.q) < 0)
      bad.push(s.name + ' пересекает ' + t.name);
    return bad;                                // должно быть []
    ```
    Не пусто: сначала сдвинь узел-цель или его ряд (`node.x/y`) прямо под родителя, чтобы прямая шла мимо (дёшево, коннектор сам перестроится;
    сдвинул узел внутри ряда: `sec.resizeWithoutConstraints(...)`, чтобы узлы остались внутри секции ряда);
    «пересекает»: сдвинь по X короткий ряд или поставь в ряду строку со входящей стрелкой верхней;
    не выходит — замени стрелку овалом-входом (перегенерируй схему с тем же `fileKey`, старую удали).
12. `generate_diagram` без `fileKey` создаёт новую доску; `planKey` обязателен: возьми его из `whoami`.
    Скриншот всей доски: `get_screenshot` с `nodeId: '0:1'` (пустой nodeId даёт ошибку).

## Пример

```mermaid
flowchart LR
  subgraph laneA ["A · Выбор времени"]
    start(["Открыл профиль репетитора"])
    a1["A1 · Профиль репетитора"]
    a2["A2 · Выбор времени"]
  end
  subgraph laneB ["B · Оплата"]
    b1["B1 · Оплата"]
    paid{"Оплата прошла?"}
    b2["B2 · Урок забронирован"]
    b3["B3 · Оплата не прошла"]
  end
  start --> a1
  a1 -->|"Записаться"| a2
  a2 -->|"16:30"| b1
  b1 -->|"Оплатить"| paid
  paid -->|"да"| b2
  paid -->|"нет"| b3
```

Ромб «Оплата прошла?» решает банк, а не пользователь. Дашь ему код: скилл дизайна попытается нарисовать
для него экран. Коды только у прямоугольников.
