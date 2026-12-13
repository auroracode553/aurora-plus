<template>
  <Teleport :to="appendTo" :disabled="!teleported">
    <Transition
      name="au-drawer"
      :css="animated"
      @after-enter="handleAfterEnter"
      @after-leave="handleAfterLeave"
    >
      <div
        v-if="rendered"
        v-show="visible"
        class="au-drawer__overlay au au-overscroll-contain au-motion-state"
        :class="{ 'is-modal': modal }"
        :style="overlayStyle"
        @mousedown.self="handleOverlayClick"
      >
        <aside
          ref="drawerRef"
          :role="mobileDrawer ? 'dialog' : undefined"
          :aria-modal="mobileDrawer && modal || undefined"
          :aria-label="mobileDrawer && !$attrs['aria-labelledby'] ? title || '抽屉' : undefined"
          v-bind="$attrs"
          class="au-drawer au-motion-panel au au-surface au-depth-overlay au-overlay-surface au-motion-state"
          :class="['is-' + resolvedDirection, 'is-padding-' + resolvedPadding, {
            'is-full-width': fullWidth && horizontal,
            'is-mobile': mobileDrawer,
            'is-dragging': dragging,
          }]"
          :style="drawerStyle"
          tabindex="-1"
          @mousedown.stop
        >
          <template v-if="!destroyOnClose || contentRendered">
            <div
              v-if="mobileDrawer"
              class="au-drawer__grip"
              aria-hidden="true"
              @pointerdown="startSwipe"
              @pointermove="moveSwipe"
              @pointerup="finishSwipe"
              @pointercancel="cancelSwipe"
              @lostpointercapture="cancelSwipe"
            />
            <header v-if="hasHeader" class="au-drawer__header" :class="{ 'has-actions': $slots['header-actions'] }">
              <div class="au-drawer__heading">
                <slot name="header" :close="close">
                  <h2 v-if="title" class="au-drawer__title au-wrap-anywhere">{{ title }}</h2>
                </slot>
              </div>
              <div v-if="$slots['header-actions']" class="au-drawer__header-actions">
                <slot name="header-actions" :close="close"></slot>
              </div>
              <AuTooltip v-if="showClose" :content="closeLabel" :disabled="!showTooltip || !closeLabel">
                <AuButton
                  class="au-drawer__close"
                  :icon="IconX"
                  :aria-label="closeLabel"
                  circle
                  :disabled="closingPending"
                  @click="close('close-button')"
                />
              </AuTooltip>
            </header>

            <div v-if="$slots.toolbar" class="au-drawer__toolbar">
              <slot name="toolbar" :close="close"></slot>
            </div>

            <div class="au-drawer__body au-scroll-region au-thin-scrollbar">
              <slot :close="close"></slot>
            </div>

            <footer v-if="$slots.footer" class="au-drawer__footer">
              <slot name="footer" :close="close"></slot>
            </footer>
          </template>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useSlots, watch } from 'vue';
import { IconX } from '../../icons.js';
import { lockBodyScroll, unlockBodyScroll } from '../../utils/scroll-lock.js';
import { useOverlayLayer } from '../../utils/overlay-layer.js';
import { AuButton } from '../button/index.js';
import { AuTooltip } from '../tooltip/index.js';

defineOptions({ inheritAttrs: false });

const props = defineProps({
  animated: { type: Boolean, default: true },
  showTooltip: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  type: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'mobile'].includes(value),
  },
  direction: {
    type: String,
    default: 'rtl',
    validator: (value) => ['ltr', 'rtl', 'ttb', 'btt'].includes(value),
  },
  size: [String, Number],
  padding: {
    type: String,
    validator: (value) => ['compact', 'default', 'none'].includes(value),
  },
  fullWidth: { type: Boolean, default: false },
  modal: { type: Boolean, default: true },
  lockScroll: { type: Boolean, default: true },
  teleported: { type: Boolean, default: true },
  appendTo: { type: [String, Object], default: 'body' },
  viewportPadding: [String, Number],
  contentPadding: [String, Number],
  closeOnClickModal: { type: Boolean, default: true },
  closeOnPressEscape: { type: Boolean, default: true },
  showClose: { type: Boolean, default: true },
  withHeader: { type: Boolean, default: true },
  closeLabel: { type: String, default: '关闭抽屉' },
  destroyOnClose: { type: Boolean, default: false },
  beforeClose: { type: Function, default: null },
  zIndex: { type: Number, default: 10000 },
});

const emit = defineEmits([
  'update:modelValue',
  'open',
  'opened',
  'close',
  'closed',
  'before-close-error',
]);
const slots = useSlots();
const overlayLayer = useOverlayLayer(() => props.zIndex);
const drawerRef = ref(null);
const visible = ref(Boolean(props.modelValue));
const rendered = ref(Boolean(props.modelValue));
const contentRendered = ref(Boolean(props.modelValue));
const closingPending = ref(false);
const dragging = ref(false);
const dragOffset = ref(0);
const swipeCloseDistance = 64;

let scrollLocked = false;
let previouslyFocusedElement = null;
let closeRequestId = 0;
let swipe = null;

const mobileDrawer = computed(() => props.type === 'mobile');
const resolvedDirection = computed(() => mobileDrawer.value ? 'btt' : props.direction);
const resolvedPadding = computed(() => props.padding ?? (mobileDrawer.value ? 'compact' : 'default'));
const horizontal = computed(() => ['ltr', 'rtl'].includes(resolvedDirection.value));
const hasHeader = computed(() => {
  return props.withHeader && Boolean(props.title || slots.header || slots['header-actions'] || props.showClose);
});
const overlayStyle = computed(() => ({
  zIndex: overlayLayer.value,
  padding: formatSize(props.viewportPadding ?? (mobileDrawer.value ? 'env(safe-area-inset-top, 0px) 0px 0px' : 0)),
}));
const drawerStyle = computed(() => {
  const size = formatSize(props.size ?? (mobileDrawer.value ? 'auto' : 'min(420px, calc(100vw - 16px))'));
  const dimensions = horizontal.value
    ? { width: props.fullWidth ? '100%' : size, height: '100%', maxWidth: props.fullWidth ? '100%' : 'calc(100% - 16px)' }
    : { width: '100%', height: size, maxHeight: 'calc(100% - 16px)' };
  return {
    ...dimensions,
    padding: formatSize(props.contentPadding ?? (mobileDrawer.value
      ? '0px env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px)' : 0)),
    translate: mobileDrawer.value ? `0 ${dragOffset.value}px` : undefined,
  };
});

function formatSize(value) {
  if (value === '' || value == null) return undefined;
  return typeof value === 'number' ? String(value) + 'px' : value;
}

function startSwipe(event) {
  if (!event.isPrimary || event.button !== 0 || swipe || closingPending.value) return;
  const handle = event.currentTarget;
  handle.setPointerCapture(event.pointerId);
  swipe = { handle, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY };
  dragging.value = true;
}

function moveSwipe(event) {
  if (event.pointerId !== swipe?.pointerId) return;
  dragOffset.value = Math.max(0, event.clientY - swipe.startY);
}

function resetSwipe() {
  const current = swipe;
  swipe = null;
  dragging.value = false;
  dragOffset.value = 0;
  if (current?.handle.hasPointerCapture(current.pointerId)) {
    current.handle.releasePointerCapture(current.pointerId);
  }
}

function finishSwipe(event) {
  if (event.pointerId !== swipe?.pointerId) return;
  const distance = event.clientY - swipe.startY;
  const horizontalDistance = Math.abs(event.clientX - swipe.startX);
  resetSwipe();
  if (distance >= swipeCloseDistance && distance > horizontalDistance) close('swipe');
}

function cancelSwipe(event) {
  if (event.pointerId === swipe?.pointerId) resetSwipe();
}

function setVisible(value) {
  if (visible.value === value) return;
  if (value) {
    rendered.value = true;
    contentRendered.value = true;
    visible.value = true;
    emit('open');
    activateDrawer();
  } else {
    resetSwipe();
    closeRequestId += 1;
    closingPending.value = false;
    visible.value = false;
    deactivateDrawer();
  }
}

function commitClose(reason) {
  if (!visible.value) return;
  resetSwipe();
  visible.value = false;
  emit('update:modelValue', false);
  emit('close', reason);
  deactivateDrawer();
}

function close(reason = 'api') {
  if (!visible.value || closingPending.value) return;
  if (typeof props.beforeClose !== 'function') {
    commitClose(reason);
    return;
  }

  closingPending.value = true;
  const requestId = ++closeRequestId;
  let settled = false;
  const finish = (allowed) => {
    if (settled || requestId !== closeRequestId) return;
    settled = true;
    closingPending.value = false;
    if (allowed !== false) commitClose(reason);
  };
  const done = (allowed = true) => finish(allowed);

  try {
    const result = props.beforeClose(done);
    if (result && typeof result.then === 'function') {
      Promise.resolve(result)
        .then((allowed) => finish(allowed !== false))
        .catch((error) => {
          finish(false);
          if (requestId === closeRequestId) emit('before-close-error', error);
        });
    } else if (result !== undefined) {
      finish(result !== false);
    }
  } catch (error) {
    finish(false);
    emit('before-close-error', error);
  }
}

function handleOverlayClick() {
  if (props.modal && props.closeOnClickModal) close('overlay');
}

function handleKeydown(event) {
  if (!visible.value || !drawerRef.value?.contains(event.target)) return;
  if (event.key === 'Escape' && props.closeOnPressEscape) {
    event.preventDefault();
    event.stopPropagation();
    close('escape');
    return;
  }
}

async function activateDrawer() {
  if (typeof document === 'undefined') return;
  previouslyFocusedElement = document.activeElement;
  document.addEventListener('keydown', handleKeydown);
  if (props.lockScroll && !scrollLocked) {
    lockBodyScroll();
    scrollLocked = true;
  }
  await nextTick();
  if (!visible.value) return;
  focusInitialElement();
}

function deactivateDrawer() {
  if (typeof document === 'undefined') return;
  document.removeEventListener('keydown', handleKeydown);
  if (scrollLocked) {
    unlockBodyScroll();
    scrollLocked = false;
  }
  if (previouslyFocusedElement && typeof previouslyFocusedElement.focus === 'function') {
    previouslyFocusedElement.focus({ preventScroll: true });
  }
  previouslyFocusedElement = null;
}

function focusInitialElement() {
  const drawer = drawerRef.value;
  if (!drawer) return;
  const autofocusTarget = drawer.querySelector('[autofocus]:not(:disabled)');
  (autofocusTarget || drawer).focus({ preventScroll: true });
}

function handleAfterEnter() {
  emit('opened');
}

function handleAfterLeave() {
  if (props.destroyOnClose && !visible.value) contentRendered.value = false;
  emit('closed');
}

watch(
  () => props.modelValue,
  (value) => setVisible(Boolean(value))
);
watch(mobileDrawer, resetSwipe, { flush: 'sync' });

onMounted(() => {
  if (visible.value) {
    emit('open');
    activateDrawer();
  }
});

onBeforeUnmount(() => {
  resetSwipe();
  closeRequestId += 1;
  closingPending.value = false;
  deactivateDrawer();
});

defineExpose({ close, drawerRef });
</script>

<style scoped lang="scss" src="./AuDrawer.scss"></style>
