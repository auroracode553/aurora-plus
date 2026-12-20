<template>
  <div
    class="au-edge-bar au"
    :class="[`is-${attach}`, `is-${placement}`, { 'is-divider': divider }]"
    :style="{ zIndex }"
  >
    <slot />
  </div>
</template>

<script setup>
defineProps({
  placement: { type: String, default: 'top', validator: value => ['top', 'bottom'].includes(value) },
  attach: { type: String, default: 'scroll', validator: value => ['viewport', 'scroll'].includes(value) },
  divider: { type: Boolean, default: true },
  zIndex: { type: Number, default: 20 },
});
</script>

<style scoped lang="scss" src="./AuEdgeBar.scss"></style>
