// Аудит экрана (v1.31.0). Вставь файл в вызов use_figma ОТДЕЛЬНЫМ вызовом после сборки или клонирования (вложенные экземпляры должны успеть загрузиться),
// замени ID и верни результат. Ожидай все массивы пустыми, см. пояснения в snippets.md (раздел «Аудит после сборки»).
const audit = async rootId => {
  const root = await figma.getNodeByIdAsync(rootId);
  const unboundFills = [], unboundStrokes = [], textNoStyle = [], small = [], offScale = [], fixedText = [], overflow = [], placeholders = [], wrapped = [], budget = [];
  const DEFAULTS = ['Кнопка', 'Заголовок', 'Слот', 'Тег', 'Подпись', 'АБ', 'Пока ничего нет', 'Здесь появится содержимое', 'Вариант ответа', 'Вариант 1', 'Вариант 2', 'Вариант 3', 'Выберите', 'Значение', 'Введите текст'];   // забытые дефолтные тексты компонентов системы (реальные defaultValue; только общие заглушки; доменные дефолты ListingCard и TutorCard лежат в DOMAIN и попадают в placeholdersDomain: если у тебя другой домен и текст случайно совпал, это не ошибка); «Все» не входит: оно бывает осознанным. Плейсхолдеры Input Default проверь глазами
  const DOMAIN = ['180 000 ₸ / мес', '2-комнатная, 54 м²', 'Алматы, ул. Абая 10', 'Айгерим Сериккызы', 'Математика, ЕНТ', '4.9 · 120 отзывов', 'от 5 000 ₸ / час'], placeholdersDomain = [];
  const unboundNums = [], clipped = [], detached = [], textClip = [], titleWrap = []; let primaryCount = 0;
  const vis = n => { for (let p = n; p && p !== root.parent; p = p.parent) if (p.visible === false) return false; return true; };   // узел и все его предки видимы
  const inInst = n => { for (let p = n.parent; p && p !== root.parent; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };   // текст внутри экземпляра компонента
  const COMP = ['Button','Input','Tag','Avatar','TutorCard','ListingCard','Header','ListRow','TabBar','Switch','Divider','Chip','SectionHeader','EmptyState','ProgressBar','Option','PlanCard','StepRow','Stepper','SegmentedControl','Checkbox','MessageInput','PhotoTile','NewsCard'];
  const all = root.findAll(() => true);
  const bound = p => p.boundVariables && p.boundVariables.color;
  const inScroll = n => { for (let p = n.parent; p && p !== root; p = p.parent) if (p.name.startsWith('scroll')) return true; return false; };   // внутри кадра «scroll…» (ряд чипов шире экрана): overflow не считаем
  const rb = root.absoluteBoundingBox;
  for (const n of all) {
    const b = n.absoluteBoundingBox;
    if (n !== root && n.visible !== false && b && !inScroll(n) && (b.x < rb.x - 0.5 || b.y < rb.y - 0.5 || b.x + b.width > rb.x + rb.width + 0.5 || b.y + b.height > rb.y + rb.height + 0.5)) overflow.push(n.id);
    if (n.type === 'TEXT') {
      if (!n.textStyleId) textNoStyle.push(n.id);
      if (vis(n) && inInst(n) && /^(title|subtitle)$/.test(n.name) && n.fontSize && n.height > n.fontSize * 1.9) { let q = n.parent; while (q && q.type !== 'INSTANCE') q = q.parent; const mc = q ? await q.getMainComponentAsync() : null; const mn = mc ? (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : mc.name) : ''; if (/^(ListRow|CartRow|CommentRow)/.test(mn)) titleWrap.push(n.id); }   // title или subtitle строки списка перенёсся на 2 строки и налезает на соседний текст: сократи
      if (n.textAutoResize === 'NONE') fixedText.push(n.id);
      if (vis(n) && inInst(n) && n.fontSize <= 20 && n.parent.name !== 'bubble' && !/^(body|text|desc|title)/i.test(n.name) && n.height > (n.lineHeight && n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value : n.fontSize * 1.3) * 1.5) wrapped.push(n.id);   // текст в 2+ строки: проверь, нужен ли перенос (в Stepper, ListRow, Tag фиксированной высоты это дефект)
      if (vis(n) && inInst(n) && n.parent && n.parent.absoluteBoundingBox && n.absoluteBoundingBox && n.absoluteBoundingBox.x + n.absoluteBoundingBox.width > n.parent.absoluteBoundingBox.x + n.parent.absoluteBoundingBox.width + 0.5) textClip.push(n.id);   // текст внутри экземпляра шире своего родителя: подпись обрежется («128 тыс», «на прошлой нед»); сократи или дай слою FILL и HEIGHT
      if (DEFAULTS.includes(n.characters) && vis(n)) placeholders.push(n.id);
      if (DOMAIN.includes(n.characters) && vis(n)) placeholdersDomain.push(n.id);   // скрытые слои (Show … = false) не считаем
    }
    if ('fills' in n && Array.isArray(n.fills) && n.type !== 'INSTANCE' && n.fills.some(f => f.type === 'SOLID' && f.visible !== false) && !n.fills.every(bound)) unboundFills.push(n.id);
    if ('strokes' in n && n.type !== 'INSTANCE' && n.strokes.some(s => s.type === 'SOLID') && !n.strokes.every(bound)) unboundStrokes.push(n.id);
    if (n.type === 'INSTANCE' && n.height < 44) { const mc = await n.getMainComponentAsync(); const mn = mc ? (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : mc.name) : n.name; if (/^(Button|Chip)/.test(mn) || /^(Button|Chip)/.test(n.name)) small.push(n.id); }   // имя берём у компонента: экземпляр Chip может называться «State=Selected»
    if (n.type === 'FRAME' && n.layoutMode === 'VERTICAL' && n.primaryAxisSizingMode === 'FIXED') {   // бюджет высоты: дети не влезают в кадр фиксированной высоты (794 > 788)
      const ch = n.children.filter(c => c.visible !== false && c.layoutPositioning !== 'ABSOLUTE');
      const need = ch.reduce((a, c) => a + c.height, 0) + n.itemSpacing * Math.max(ch.length - 1, 0) + n.paddingTop + n.paddingBottom;
      if (need > n.height + 0.5) budget.push(n.id + ':' + Math.round(need) + '>' + Math.round(n.height));
    }
    if (n.type === 'INSTANCE' && n.variantProperties && ['Primary','CTA'].includes(n.variantProperties.Variant) && vis(n)) primaryCount++;   // правило 6: одна главная кнопка на экран
    if (n.type === 'FRAME' && n !== root && COMP.some(c => n.name === c || n.name.startsWith(c + ' '))) detached.push(n.id);   // отсоединённый компонент (рамка с именем компонента)
    if (n.type === 'FRAME' && n !== root && n.layoutMode !== 'NONE' && b && !n.name.startsWith('scroll')) {   // кадр с именем «scroll…» (ряд чипов 3,5 штуки) обрезает намеренно и не проверяется; контент вышел за границы контейнера (clipsContent режет молча)
      for (const ch of n.children) { const cb = ch.absoluteBoundingBox; if (ch.visible !== false && ch.layoutPositioning !== 'ABSOLUTE' && cb && (cb.x < b.x - 0.5 || cb.y < b.y - 0.5 || cb.x + cb.width > b.x + b.width + 0.5 || cb.y + cb.height > b.y + b.height + 0.5)) clipped.push(ch.id); }
    }
    if (n.type !== 'INSTANCE' && n !== root && 'boundVariables' in n) {   // правило 2: отступы и радиусы привязаны к переменным
      const bv = n.boundVariables || {};
      if ('layoutMode' in n && n.layoutMode !== 'NONE') for (const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) if (n[k] > 0 && !bv[k]) unboundNums.push(n.id + ':' + k);
      if ('layoutMode' in n && n.layoutMode !== 'NONE' && n.primaryAxisAlignItems !== 'SPACE_BETWEEN' && n.itemSpacing > 0 && !bv.itemSpacing) unboundNums.push(n.id + ':itemSpacing');
      if ('topLeftRadius' in n && n.topLeftRadius > 0 && !bv.topLeftRadius) unboundNums.push(n.id + ':radius');
    }
    if ('layoutMode' in n && n.layoutMode !== 'NONE' && n.type !== 'INSTANCE') {
      for (const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing']) if (n[k] % 4 !== 0) offScale.push(n.id + ':' + k);
    }
  }
  return { total: all.length, unboundFills, unboundStrokes, textNoStyle, small, offScale, fixedText, overflow, clipped, unboundNums, placeholders, placeholdersDomain, wrapped, budget, detached, textClip, titleWrap, primaryCount, modes: root.explicitVariableModes };   // modes у Dark-клона должен содержать режим '1:2' коллекции Theme   // overflow ловит кнопку, не влезшую в 844
};
const IDS = ['ID_ЭКРАНА'];   // можно несколько ID сразу (светлый и тёмный экран): вернётся массив результатов
const res = []; for (const id of IDS) res.push({ id, ...(await audit(id)) });
return res;
