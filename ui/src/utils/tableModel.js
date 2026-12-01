function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function toPositiveNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function getColumnKey(column, index) {
  return column.key ?? column.dataKey ?? `column-${index}`;
}

export function resolveTableColumns(columns, viewportWidth = 0, measuredWidths = new Map()) {
  const normalized = columns.map((column, index) => {
    const key = getColumnKey(column, index);
    const isUtilityColumn = column.type === 'selection' || column.type === 'index';
    const minWidth = Math.ceil(toPositiveNumber(column.minWidth, isUtilityColumn ? 44 : 60));
    const maxWidth = Math.max(minWidth, Math.floor(toPositiveNumber(column.maxWidth, Number.POSITIVE_INFINITY)));
    const explicitWidth = toPositiveNumber(column.width, 0);
    const adaptive = !explicitWidth && !isUtilityColumn;
    const baseWidth = clamp(explicitWidth || (isUtilityColumn ? 48 : measuredWidths.get(String(key)) ?? 120), minWidth, maxWidth);
    const weight = Number(column.flexGrow);
    return {
      ...column,
      key,
      dataKey: column.dataKey ?? column.key ?? '',
      width: baseWidth,
      minWidth,
      maxWidth,
      adaptive,
      flexGrow: column.flexGrow == null ? (adaptive ? 1 : 0) : (Number.isFinite(weight) ? Math.max(weight, 0) : 0),
      resolvedWidth: baseWidth,
      align: isUtilityColumn ? 'center' : (['left', 'center', 'right'].includes(column.align) ? column.align : 'left'),
    };
  });

  const baseWidth = normalized.reduce((sum, column) => sum + column.width, 0);
  if (viewportWidth > 0 && viewportWidth < baseWidth) {
    // 收缩内容偏好宽度，不突破可读下限；固定尺寸列不参加收缩。
    const shrinkable = normalized.filter((column) => column.adaptive && column.flexGrow > 0);
    const capacity = shrinkable.reduce((sum, column) => sum + column.width - column.minWidth, 0);
    const reduction = Math.min(baseWidth - viewportWidth, capacity);
    if (capacity) for (const column of shrinkable) {
      column.resolvedWidth -= reduction * (column.width - column.minWidth) / capacity;
    }
  } else {
    let remaining = Math.max(viewportWidth - baseWidth, 0);
    let growing = normalized.filter((column) => column.flexGrow > 0 && column.resolvedWidth < column.maxWidth);
    // 达到上限的列退出分配，余量继续交给其他列，避免右侧留下未分配空白。
    while (remaining > 0.001 && growing.length) {
      const weight = growing.reduce((sum, column) => sum + column.flexGrow, 0);
      const budget = remaining;
      for (const column of growing) {
        const addition = Math.min(budget * column.flexGrow / weight, column.maxWidth - column.resolvedWidth);
        column.resolvedWidth += addition;
        remaining -= addition;
      }
      growing = growing.filter((column) => column.resolvedWidth < column.maxWidth);
    }
  }
  const withWidths = normalized;
  let accumulatedWidth = 0;
  let roundedWidth = 0;
  for (const column of withWidths) {
    accumulatedWidth += column.resolvedWidth;
    const next = Math.round(accumulatedWidth);
    column.resolvedWidth = next - roundedWidth;
    roundedWidth = next;
  }

  let leftOffset = 0;
  withWidths.forEach((column) => {
    if (column.fixed === true || column.fixed === 'left') {
      column.fixedSide = 'left';
      column.fixedOffset = leftOffset;
      leftOffset += column.resolvedWidth;
    }
  });

  let rightOffset = 0;
  [...withWidths].reverse().forEach((column) => {
    if (column.fixed === 'right') {
      column.fixedSide = 'right';
      column.fixedOffset = rightOffset;
      rightOffset += column.resolvedWidth;
    }
  });
  return withWidths;
}

export function getValueByPath(target, path) {
  if (!path) return undefined;
  const segments = Array.isArray(path)
    ? path
    : String(path).replace(/\[([^\]]+)\]/g, '.$1').split('.').filter(Boolean);
  return segments.reduce((value, segment) => value?.[segment], target);
}

function compareValues(left, right) {
  if (Object.is(left, right)) return 0;
  if (left == null) return -1;
  if (right == null) return 1;
  if (typeof left === 'number' && typeof right === 'number') return left - right;
  if (left instanceof Date && right instanceof Date) return left.getTime() - right.getTime();
  return String(left).localeCompare(String(right), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

export function sortTableRows(data, columns, sortBy) {
  if (!sortBy?.key || !sortBy.order) {
    return data.map((row, index) => ({ row, sourceIndex: index }));
  }
  const column = columns.find((item) => item.key === sortBy.key);
  if (!column) return data.map((row, index) => ({ row, sourceIndex: index }));

  const direction = sortBy.order === 'descending' ? -1 : 1;
  return data
    .map((row, index) => ({ row, sourceIndex: index }))
    .sort((left, right) => {
      const comparison = typeof column.sortMethod === 'function'
        ? column.sortMethod(left.row, right.row, column)
        : compareValues(
            getValueByPath(left.row, column.dataKey),
            getValueByPath(right.row, column.dataKey),
          );
      return comparison === 0 ? left.sourceIndex - right.sourceIndex : comparison * direction;
    });
}

export function normalizeSort(value) {
  const key = value?.key ?? value?.columnKey ?? '';
  const order = ['ascending', 'descending'].includes(value?.order) ? value.order : '';
  return { key, order };
}

export function formatSize(value) {
  return typeof value === 'number' ? `${value}px` : value;
}
