// 已渲染表头与单元格的自然宽度测量；普通表格和虚拟表格共用，不扫描未渲染数据。
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

export function useTableMeasurements(root, columns) {
  const measuredWidths = ref(new Map());
  let observer;
  let frame = 0;
  let element;
  let fontSet;
  let rebuild = true;
  let cells = new Map();
  const dirtyKeys = new Set();

  function schedule(key) {
    if (key != null) dirtyKeys.add(String(key));
    else for (const column of columns.value) dirtyKeys.add(String(column.key));
    if (!frame && element) frame = requestAnimationFrame(measure);
  }

  function measure() {
    frame = 0;
    if (!element?.isConnected || !element.getClientRects().length) return;
    if (rebuild) {
      cells = new Map();
      for (const cell of element.querySelectorAll('[data-au-table-column]')) {
        if (cell.closest('.au-table, .au-virtual-table') !== element) continue;
        const key = cell.getAttribute('data-au-table-column');
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(cell);
      }
      rebuild = false;
    }
    const pending = columns.value.filter((column) => dirtyKeys.has(String(column.key)) && !Number(column.width)
      && !['selection', 'index'].includes(column.type));
    dirtyKeys.clear();
    const targets = pending.flatMap((column) => cells.get(String(column.key)) ?? []);
    for (const cell of targets) cell.setAttribute('data-au-table-measure', '');
    const next = new Map(measuredWidths.value);
    for (const column of pending) {
      let width = 0;
      for (const cell of cells.get(String(column.key)) ?? []) {
        const content = cell.querySelector(':scope > [data-au-table-content]');
        if (!content) continue;
        const style = getComputedStyle(cell);
        width = Math.max(width, content.getBoundingClientRect().width
          + parseFloat(style.paddingInlineStart || 0) + parseFloat(style.paddingInlineEnd || 0));
      }
      // 长正文的基础宽度有界，最终列宽仍可继续伸展；同一列只增长，避免滚动和行情更新时抖动。
      const preferred = column.flexGrow === 0 ? Math.ceil(width) : Math.min(Math.ceil(width), 240);
      if (preferred > (next.get(String(column.key)) ?? 0)) next.set(String(column.key), preferred);
    }
    for (const cell of targets) cell.removeAttribute('data-au-table-measure');
    if ([...next].some(([key, width]) => measuredWidths.value.get(key) !== width)) measuredWidths.value = next;
  }

  function onMutations(records) {
    for (const record of records) {
      const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      const cell = target?.closest('[data-au-table-column]');
      // 自身列宽、定位与测量属性不再次触发测量。
      if (record.type === 'attributes' && target === cell) continue;
      if (cell && cell.closest('.au-table, .au-virtual-table') === element) schedule(cell.getAttribute('data-au-table-column'));
      else if (record.type === 'childList') { rebuild = true; schedule(); }
    }
  }
  function refresh() { schedule(); }
  function cleanup() {
    observer?.disconnect();
    element?.removeEventListener('load', refresh, true);
    fontSet?.removeEventListener('loadingdone', refresh);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    element = undefined;
    cells.clear();
    dirtyKeys.clear();
  }
  // 声明式列来自默认插槽，必须由首次 render 先读取；后续观察只在 render 完成后使用已求值的列。
  onMounted(() => {
    watch([root, () => columns.value.some((column) => !Number(column.width)
      && !['selection', 'index'].includes(column.type))], ([value, adaptive]) => {
      cleanup();
      if (!value || !adaptive) return;
      element = value;
      rebuild = true;
      observer = new MutationObserver(onMutations);
      observer.observe(element, { subtree: true, childList: true, characterData: true,
        attributes: true, attributeFilter: ['class', 'src'] });
      element.addEventListener('load', refresh, true);
      fontSet = element.ownerDocument.fonts;
      fontSet?.addEventListener('loadingdone', refresh);
      schedule();
    }, { immediate: true, flush: 'post' });
    watch(() => columns.value.map(({ key, width, minWidth, maxWidth, flexGrow }) => [key, width, minWidth, maxWidth, flexGrow]), () => {
      const active = new Set(columns.value.map((column) => String(column.key)));
      const retained = new Map([...measuredWidths.value].filter(([key]) => active.has(key)));
      if (retained.size !== measuredWidths.value.size) measuredWidths.value = retained;
      rebuild = true;
      schedule();
    }, { flush: 'post' });
  });
  onBeforeUnmount(cleanup);
  return { measuredWidths, measureColumns: refresh };
}
