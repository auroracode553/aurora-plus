<template>
  <AuEdgeBar
    v-bind="$attrs"
    class="au-tab-bar"
    :placement="placement"
    attach="viewport"
    :z-index="zIndex"
  >
    <div
      class="au-tab-bar__items"
      @pointerdown="startPreview" @pointermove="updatePreview" @pointerup="finishPreview"
      @pointercancel="cancelPreview" @lostpointercapture="cancelPreview"
    >
      <button
        v-for="item in items" :key="resolveValue(item)" type="button"
        class="au-tab-bar__item" :class="{ 'is-selected': isSelected(item) }"
        :aria-current="props.modelValue === resolveValue(item) ? 'page' : undefined"
        @click="event => { if (event.detail === 0) chooseItem(resolveValue(item)) }"
      >
        <span class="au-tab-bar__icon" :style="iconStyle(item)" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </button>
    </div>
  </AuEdgeBar>
</template>

<script setup>
import { computed, ref } from 'vue';
import { AuEdgeBar } from '../edge-bar/index.js';

defineOptions({ inheritAttrs: false });
const props = defineProps({
  items: { type: Array, default: () => [] },
  modelValue: { type: [String, Number], default: '' },
  valueKey: { type: String, default: 'value' },
  // 栏体贴哪一侧边缘；位置是变体维度，走属性不改组件名。
  placement: { type: String, default: 'bottom', validator: value => ['top', 'bottom'].includes(value) },
  zIndex: { type: Number, default: 40 },
});
const emit = defineEmits(['update:modelValue', 'change', 'select']);
const previewValue = ref(null);
const visualValue = computed(() => previewValue.value ?? props.modelValue);
let activePointerId = null;

const resolveValue = item => item?.[props.valueKey] ?? '';
const isSelected = item => visualValue.value === resolveValue(item);

function iconStyle(item) {
  const image = item.icon ? `url(${JSON.stringify(item.icon)})` : 'none';
  return {
    maskImage: image,
    WebkitMaskImage: image,
    backgroundColor: isSelected(item) ? item.color || 'currentColor' : 'currentColor',
  };
}

// 按下与滑动只更新颜色预览，松手才提交选中值。
function tabAt(event) {
  const { left, top, right, bottom, width } = event.currentTarget.getBoundingClientRect();
  if (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom || !width) return null;
  return resolveValue(props.items[Math.floor((event.clientX - left) * props.items.length / width)]);
}

function chooseItem(value) {
  if (value == null || value === '' || value === props.modelValue) return;
  emit('update:modelValue', value);
  emit('change', value);
  emit('select', value);
}

function startPreview(event) {
  if (activePointerId !== null) return cancelPreview();
  if (!event.isPrimary || event.button !== 0) return;
  activePointerId = event.pointerId;
  previewValue.value = tabAt(event);
  event.currentTarget.setPointerCapture(event.pointerId);
}

function updatePreview(event) {
  if (activePointerId === event.pointerId) previewValue.value = tabAt(event);
}

function finishPreview(event) {
  if (activePointerId !== event.pointerId) return;
  const value = tabAt(event);
  cancelPreview();
  chooseItem(value);
}

function cancelPreview() {
  activePointerId = null;
  previewValue.value = null;
}
</script>

<style scoped lang="scss" src="./AuTabBar.scss"></style>
