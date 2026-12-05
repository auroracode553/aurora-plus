<template>
  <button
    class="au-button au au-control-reset au-inline-center au-depth-control au-motion-state"
    :class="buttonClasses"
    :type="nativeType"
    :disabled="disabled || loading"
    v-bind="$attrs"
    :title="showTooltip ? title || undefined : undefined"
    :aria-label="$attrs['aria-label'] || title || undefined"
    :aria-busy="loading || $attrs['aria-busy']"
    :style="buttonStyle"
    @click="handleClick"
  >
    <span
      v-if="hasProgress"
      class="au-button__progress-fill"
      :style="{ width: `${progressPercent}%` }"
      aria-hidden="true"
    />
    <slot name="icon">
      <AuIcon v-if="icon" class="au-button__icon" :icon="icon" />
    </slot>
    <span v-if="$slots.default" class="au-button__content au-truncate"><slot></slot></span>
  </button>
</template>

<script setup>
import { computed, useSlots } from 'vue';
import { AuIcon } from '../icon/index.js';

defineOptions({ inheritAttrs: false });

const props = defineProps({
  showTooltip: { type: Boolean, default: false },
  title: { type: String, default: '' },
  type: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'primary', 'success', 'info', 'warning', 'danger', 'menu'].includes(value),
  },
  selected: { type: Boolean, default: undefined },
  selectedColor: { type: String, default: '' },
  nativeType: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value),
  },
  /** Tabler Icons Vue 组件，传入组件本身而不是字符串名称。 */
  icon: { type: [Object, Function], default: null },
  circle: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  progress: { type: Number, default: null },
});

const emit = defineEmits(['click']);
const slots = useSlots();

const isSelected = computed(() => Boolean(props.selected));
const hasDisabledAppearance = computed(() => props.disabled && !props.loading);
const progressPercent = computed(() => (
  Number.isFinite(props.progress) ? Math.min(100, Math.max(0, props.progress)) : null
));
const hasProgress = computed(() => props.loading && progressPercent.value !== null);

const isIconOnly = computed(() => {
  return !slots.default && Boolean(props.icon || slots.icon);
});

const buttonStyle = computed(() => {
  const color = String(props.selectedColor || '').trim();
  if (props.type !== 'menu' || !isSelected.value || !color || hasDisabledAppearance.value) {
    return undefined;
  }

  // 只注入选中强调色，浅色背景由 CSS 基于 currentColor 自动生成。
  return { color };
});

const buttonClasses = computed(() => [
  `au-button--${props.type}`,
  {
    'is-circle': props.circle,
    'is-icon-only': isIconOnly.value,
    'is-selected': isSelected.value,
    'is-disabled': hasDisabledAppearance.value,
    'is-loading': props.loading,
    'has-progress': hasProgress.value,
    'au-disabled': hasDisabledAppearance.value,
  },
]);

function handleClick(event) {
  if (!props.disabled && !props.loading) emit('click', event);
}
</script>

<style scoped lang="scss" src="./AuButton.scss"></style>
