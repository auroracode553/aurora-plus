<template>
  <AuEdgeBar
    class="au-nav-bar"
    :class="`is-${type}`"
    :attach="attach"
    :z-index="zIndex"
    :divider="false"
    :style="{
      '--au-nav-bar-inset-top': insetTop,
      '--au-nav-bar-pad-bottom': padBottom,
    }"
  >
    <div class="au-nav-bar__row">
      <slot name="leading" />
      <div class="au-nav-bar__main">
        <strong v-if="title" class="au-nav-bar__title">{{ title }}</strong>
        <slot />
      </div>
      <slot name="actions" />
    </div>
  </AuEdgeBar>
</template>

<script setup>
import AuEdgeBar from '../edge-bar/AuEdgeBar.vue';

defineOptions({ name: 'AuNavBar' });

defineProps({
  // 栏体形态。移动端是当前唯一形态；新增形态在本组件内按 type 分支实现，不另起带平台词的组件名。
  type: { type: String, default: 'mobile', validator: value => value === 'mobile' },
  // 栏标题；需要自定义中间内容时改用默认插槽。
  title: { type: String, default: '' },
  // viewport：脱离滚动容器的常驻栏；scroll：随页面内容吸顶。
  attach: { type: String, default: 'viewport', validator: value => ['viewport', 'scroll'].includes(value) },
  zIndex: { type: Number, default: 30 },
  // 顶部系统安全区。宿主自己有安全区变量时可传入替换默认的 env()。
  insetTop: { type: String, default: 'env(safe-area-inset-top, 0px)' },
  // 行下方不留额外空白，间距交给调用方页面的布局规则。
  padBottom: { type: String, default: '0px' },
});
</script>

<style scoped lang="scss" src="./AuNavBar.scss"></style>
