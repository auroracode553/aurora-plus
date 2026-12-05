<template>
  <component
    :is="isConnected ? AuButtonGroup : 'div'"
    :class="[isConnected ? 'au-tabs-connected' : ['au-tabs au au-motion-state', `is-${type}`], { 'is-fill': fill }]"
    :role="isConnected ? 'tablist' : undefined"
    @keydown="handleKeydown"
  >
    <span v-if="!isConnected" ref="indicatorRef" class="au-tabs__indicator" :style="indicatorStyle" />
    <component
      :is="isConnected ? AuButtonGroupItem : 'button'"
      v-for="item in items"
      :key="resolveValue(item)"
      :class="isConnected ? 'au-tabs-connected__tab' : [tabClasses, { 'is-active': isActive(item) }]"
      :type="isConnected ? (isActive(item) ? 'primary' : 'default') : 'button'"
      :role="isConnected ? 'tab' : undefined"
      :aria-selected="isConnected ? isActive(item) : undefined"
      :selected="isConnected ? isActive(item) : undefined"
      :disabled="item.disabled"
      :tabindex="item === focusableTab ? 0 : -1"
      :title="showTooltip ? item.title || undefined : undefined"
      v-bind="isConnected ? { showTooltip } : {}"
      @click="selectItem(item)"
    >
      <template v-if="isConnected">{{ item.label }}</template>
      <span v-else class="au-tabs__label" data-au-indicator-target>
        <span class="au-truncate">{{ item.label }}</span>
      </span>
    </component>
  </component>
</template>

<script setup>
import { computed, ref } from 'vue';
import { AuButtonGroup, AuButtonGroupItem } from '../button-group/index.js';
import { useTabIndicator } from '../../utils/use-tab-indicator.js';

const props = defineProps({
  showTooltip: { type: Boolean, default: false },
  modelValue: { type: [String, Number], default: '' },
  items: { type: Array, default: () => [] },
  valueKey: { type: String, default: 'value' },
  type: { type: String, default: 'default', validator: value => ['default', 'simple', 'connected'].includes(value) },
  fill: { type: Boolean, default: false },
});

const emit = defineEmits(['update:modelValue', 'change', 'select']);
const tabClasses = 'au-tabs__tab au-control-reset au-disabled-text au-motion-control';
const isConnected = computed(() => props.type === 'connected');
const focusableTab = computed(() => props.items.find(item => !item.disabled && isActive(item))
  ?? props.items.find(item => !item.disabled));
const indicatorRef = ref(null);
const tabsRef = computed(() => indicatorRef.value?.parentElement ?? null);
const indicatorStyle = useTabIndicator(tabsRef, {
  target: () => tabsRef.value?.querySelector(props.type === 'simple'
    ? '.au-tabs__tab.is-active .au-tabs__label' : '.au-tabs__tab.is-active'),
  dependencies: [() => props.modelValue, () => props.items, () => props.valueKey, () => props.fill, () => props.type],
  // 分段选中层跟随按钮，简约指示线只跟随文字宽度。
  geometry: ({ x, y, width, height }) => props.type === 'simple'
    ? { x, y: y + height + 1, width, height: 2 } : { x, y, width, height },
});

function resolveValue(item) {
  return item?.[props.valueKey];
}

function isActive(item) {
  return Object.is(resolveValue(item), props.modelValue);
}

function selectItem(item) {
  if (!item || item.disabled) return;
  const nextValue = resolveValue(item);
  const previousValue = props.modelValue;
  emit('select', nextValue, item);
  if (Object.is(nextValue, previousValue)) return;
  emit('update:modelValue', nextValue);
  emit('change', nextValue, previousValue, item);
}

function handleKeydown(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const tabs = Array.from(event.currentTarget.querySelectorAll(':scope > button:not(:disabled)'));
  if (tabs.length === 0) return;

  let nextIndex = -1;
  const currentIndex = tabs.indexOf(document.activeElement);
  if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = tabs.length - 1;
  else if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1 + tabs.length) % tabs.length;
  else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  else return;

  event.preventDefault();
  tabs[nextIndex].focus();
  tabs[nextIndex].click();
}
</script>

<style scoped lang="scss" src="./AuTabs.scss"></style>
