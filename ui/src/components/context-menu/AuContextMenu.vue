<template>
  <Teleport :to="appendTo" :disabled="!teleported">
    <Transition name="au-float" appear>
      <div
        v-if="visible"
        ref="menuRef"
        class="au-context-menu au au-surface au-depth-overlay au-overlay-surface au-menu-surface au-menu-panel au-motion-state"
        :style="menuStyle"
        tabindex="-1"
        @contextmenu.prevent
        @mousedown.stop
        @mousemove="trackPointer"
        @mouseleave="leavePanel"
        @keydown="handleKeydown"
      >
        <template v-for="(section, sectionIndex) in items" :key="section.id ?? sectionIndex">
          <div
            v-if="section.type === 'icon-row' || section.type === 'icon-grid'"
            :class="section.type === 'icon-row' ? 'au-context-menu__icon-row' : 'au-context-menu__icon-grid'"
            @mouseenter="hoverItem('', $event)"
            @focusin="activateItem('')"
          >
            <AuTooltip v-for="item in section.items" :key="item.id" :content="item.label" placement="top" :disabled="!showTooltip">
              <button
                class="au-context-menu__tool-button au-grid-center au-disabled-text"
                :class="{ 'is-danger': item.danger }"
                type="button"
                :disabled="item.disabled || selecting"
                :aria-label="item.label"
                @click="selectItem(item)"
              >
                <AuIcon class="au-context-menu__tool-icon" :icon="item.icon" :color="iconColor" />
              </button>
            </AuTooltip>
          </div>

          <template v-else-if="section.type === 'button-group' || section.type === 'group'">
            <button
              v-for="item in section.items"
              :key="item.id"
              class="au-context-menu__item au-menu-action"
              :class="{ 'is-danger': item.danger }"
              type="button"
              :title="showTooltip ? item.title : undefined"
              :disabled="item.disabled || selecting"
              @mouseenter="hoverItem('', $event)"
              @focus="activateItem('')"
              @click="selectItem(item)"
            >
              <AuIcon v-if="item.icon" class="au-context-menu__item-icon" :icon="item.icon" />
              <span class="au-context-menu__label au-menu-label">{{ item.label }}</span>
              <span v-if="item.shortcut" class="au-context-menu__shortcut au-menu-shortcut au-meta-muted">{{ item.shortcut }}</span>
            </button>
          </template>

          <button
            v-else-if="section.type === 'button' || section.type === 'item'"
            class="au-context-menu__item au-menu-action"
            :class="{ 'is-danger': resolveSectionItem(section).danger }"
            type="button"
            :disabled="resolveSectionItem(section).disabled || selecting"
            @mouseenter="hoverItem('', $event)"
            @focus="activateItem('')"
            @click="selectItem(resolveSectionItem(section))"
          >
            <AuIcon v-if="resolveSectionItem(section).icon" class="au-context-menu__item-icon" :icon="resolveSectionItem(section).icon" />
            <span class="au-context-menu__label au-menu-label">{{ resolveSectionItem(section).label }}</span>
            <span v-if="resolveSectionItem(section).shortcut" class="au-context-menu__shortcut au-menu-shortcut au-meta-muted">{{ resolveSectionItem(section).shortcut }}</span>
          </button>

          <div
            v-else-if="section.type === 'submenu'"
            class="au-context-menu__submenu-wrapper au-menu-submenu-host"
            @mouseenter="hoverItem(section.disabled || selecting ? '' : resolveSectionKey(section, sectionIndex), $event)"
            @mouseleave="leaveItem(resolveSectionKey(section, sectionIndex), $event)"
          >
            <button
              class="au-context-menu__item au-menu-action has-submenu"
              :class="{ 'is-active': activeSubmenuKey === resolveSectionKey(section, sectionIndex) }"
              type="button"
              :disabled="section.disabled || selecting"
              aria-haspopup="menu"
              :aria-expanded="!section.disabled && activeSubmenuKey === resolveSectionKey(section, sectionIndex)"
              @focus="activateItem(resolveSectionKey(section, sectionIndex), $event.currentTarget.parentElement)"
              @keydown.right.prevent="activateItem(resolveSectionKey(section, sectionIndex), $event.currentTarget.parentElement)"
            >
              <AuIcon v-if="section.icon" class="au-context-menu__item-icon" :icon="section.icon" />
              <span class="au-context-menu__label au-menu-label">{{ section.label }}</span>
              <AuIcon class="au-context-menu__arrow" :icon="IconChevronRight" />
            </button>

            <Transition name="au-float">
              <div
                v-if="!section.disabled && activeSubmenuKey === resolveSectionKey(section, sectionIndex)"
                class="au-context-submenu au au-surface au-depth-overlay au-overlay-surface au-menu-surface au-menu-panel au-menu-submenu-mobile au-motion-state"
                @mouseenter="keepOpen"
              >
                <template v-for="(item, itemIndex) in section.items" :key="item.id || itemIndex">
                  <div v-if="item.kind === 'separator' || item.type === 'separator'" class="au-context-menu__separator au-menu-separator"></div>
                  <button
                    v-else
                    class="au-context-menu__item au-menu-action"
                    :class="{ 'is-danger': item.danger }"
                    type="button"
                    :disabled="item.disabled || selecting"
                    @click="selectItem(item)"
                  >
                    <AuIcon v-if="item.icon" class="au-context-menu__item-icon" :icon="item.icon" />
                    <span class="au-context-menu__label au-menu-label">{{ item.label }}</span>
                    <span v-if="item.shortcut" class="au-context-menu__shortcut au-menu-shortcut au-meta-muted">{{ item.shortcut }}</span>
                  </button>
                </template>
              </div>
            </Transition>
          </div>

          <div v-else-if="section.type === 'separator'" class="au-context-menu__separator au-menu-separator"></div>
        </template>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { getFloatingActions } from '../../utils/floating-actions.js';
import { useSubmenuHover } from '../../utils/use-submenu-hover.js';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { IconChevronRight } from '../../icons.js';
import { AuIcon } from '../icon/index.js';
import { AuTooltip } from '../tooltip/index.js';

const VIEWPORT_GAP = 8;

const props = defineProps({
  showTooltip: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: true },
  items: { type: Array, default: () => [] },
  position: { type: Object, default: () => ({ x: 0, y: 0 }) },
  iconColor: { type: String, default: '' },
  beforeSelect: { type: Function, default: null },
  hideOnSelect: { type: Boolean, default: true },
  closeOnClickOutside: { type: Boolean, default: true },
  teleported: { type: Boolean, default: true },
  appendTo: { type: [String, Object], default: 'body' },
  zIndex: { type: Number, default: 2200 },
});

const emit = defineEmits(['update:modelValue', 'select', 'action', 'cancel', 'close']);
const menuRef = ref(null);
const visible = ref(props.modelValue);
const selecting = ref(false);
const { activeSubmenuKey, activateItem, hoverItem, leaveItem, leavePanel, keepOpen, trackPointer } = useSubmenuHover({
  getSubmenuElement: (host) => host.querySelector(':scope > .au-context-submenu:not(.au-float-leave-active)'),
});
const adjustedPosition = ref({ x: props.position.x || 0, y: props.position.y || 0 });

const menuStyle = computed(() => ({
  left: `${adjustedPosition.value.x}px`,
  top: `${adjustedPosition.value.y}px`,
  zIndex: props.zIndex,
}));

function resolveSectionKey(section, index) {
  return section.id ?? `submenu-${index}`;
}

function resolveSectionItem(section) {
  return section.item || section;
}

async function selectItem(item) {
  if (!item || item.disabled || selecting.value) return;
  selecting.value = true;

  try {
    const allowed = props.beforeSelect ? await props.beforeSelect(item) : true;
    if (allowed === false) {
      emit('cancel', item);
      return;
    }
    emit('select', item);
    emit('action', item);
    if (props.hideOnSelect) close('select');
  } finally {
    selecting.value = false;
  }
}

function close(reason = 'api') {
  if (!visible.value) return;
  visible.value = false;
  activateItem('');
  emit('update:modelValue', false);
  emit('close', reason);
}

function handleOutsidePointer(event) {
  if (!visible.value || !props.closeOnClickOutside) return;
  if (menuRef.value && menuRef.value.contains(event.target)) return;
  close('outside');
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    close('escape');
    return;
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

  event.preventDefault();
  const buttons = getEnabledButtons();
  if (buttons.length === 0) return;
  const currentIndex = buttons.indexOf(document.activeElement);
  let nextIndex = 0;
  if (event.key === 'End') nextIndex = buttons.length - 1;
  else if (event.key === 'ArrowDown') nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % buttons.length;
  else if (event.key === 'ArrowUp') nextIndex = currentIndex < 0 ? buttons.length - 1 : (currentIndex - 1 + buttons.length) % buttons.length;
  buttons[nextIndex].focus();
}

function getEnabledButtons() {
  if (!visible.value) return [];
  return getFloatingActions(menuRef.value);
}

async function updatePosition() {
  adjustedPosition.value = { x: Number(props.position.x) || 0, y: Number(props.position.y) || 0 };
  await nextTick();
  const menu = menuRef.value;
  if (!menu || typeof window === 'undefined') return;
  const rect = menu.getBoundingClientRect();
  adjustedPosition.value = {
    x: clamp(adjustedPosition.value.x, VIEWPORT_GAP, window.innerWidth - rect.width - VIEWPORT_GAP),
    y: clamp(adjustedPosition.value.y, VIEWPORT_GAP, window.innerHeight - rect.height - VIEWPORT_GAP),
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, Math.max(min, max)));
}

watch(
  () => props.modelValue,
  (value) => {
    visible.value = value;
    if (!value) activateItem('');
    if (value) {
      updatePosition();
      nextTick(() => {
        if (menuRef.value) menuRef.value.focus();
      });
    }
  }
);

watch(
  () => [props.position.x, props.position.y, props.items],
  updatePosition,
  { deep: true }
);

// 内联子菜单会改变根面板高度，展开与收起后继续执行原有的视口避让。
watch(activeSubmenuKey, () => {
  if (visible.value) updatePosition();
}, { flush: 'post' });

onMounted(() => {
  if (typeof document !== 'undefined') document.addEventListener('pointerdown', handleOutsidePointer, true);
  if (typeof window !== 'undefined') window.addEventListener('resize', updatePosition);
  if (visible.value) {
    updatePosition();
    nextTick(() => {
      if (menuRef.value) menuRef.value.focus();
    });
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') document.removeEventListener('pointerdown', handleOutsidePointer, true);
  if (typeof window !== 'undefined') window.removeEventListener('resize', updatePosition);
});

defineExpose({ close, menuRef, updatePosition });
</script>

<style scoped lang="scss" src="./AuContextMenu.scss"></style>
