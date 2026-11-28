import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { getLayoutBox } from './layout-box.js';

// 根据选中标签的布局坐标直接定位指示层，外观对应的几何由组件决定。
export function useTabIndicator(root, { target, dependencies, geometry }) {
  const style = ref({ opacity: 0 });
  let observer;
  let disposed = false;

  function sync() {
    const container = root.value;
    const selected = target();
    if (!container || !selected) {
      style.value = { opacity: 0 };
      return;
    }
    // 使用布局坐标，避免把按压缩放和祖先变换后的尺寸固化到选中层。
    const { x, y, width, height } = geometry(getLayoutBox(selected, container));
    style.value = {
      opacity: width && height ? 1 : 0,
      transform: `translate(${x}px, ${y}px)`,
      width: `${width}px`,
      height: `${height}px`,
    };
  }

  function observe() {
    observer?.disconnect();
    if (!root.value || !observer) return;
    observer.observe(root.value);
    root.value.querySelectorAll('button, [data-au-indicator-target]').forEach((element) => observer.observe(element));
  }

  onMounted(() => {
    if (typeof ResizeObserver !== 'undefined') observer = new ResizeObserver(() => sync());
    observe();
    sync();
  });
  watch(dependencies, async () => {
    await nextTick();
    if (disposed) return;
    observe();
    sync();
  }, { deep: true, flush: 'post' });
  onBeforeUnmount(() => {
    disposed = true;
    observer?.disconnect();
  });
  return style;
}
