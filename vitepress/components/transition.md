<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import TransitionBasic from '../.vitepress/theme/examples/transition/TransitionBasic.vue';
import exampleSource from '../.vitepress/theme/examples/transition/TransitionBasic.vue?demo-source';
</script>

# Transition 动画

`AuTransition` 处理单个元素的显隐，`AuTransitionGroup` 处理列表增删和排序。

## 基础用法

<DemoBlock :source="exampleSource">
  <TransitionBasic />
</DemoBlock>

`AuTransition` 的默认插槽应只有一个可动画元素，可配合 `v-if` 或 `v-show` 使用。`AuTransitionGroup` 每个直接子项须有稳定且唯一的 `key`。列表位置过渡使用直接子项的 `transform`，需要自定义变换的元素应放进带 `key` 的外层容器。

## Transition / TransitionGroup API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| preset | 动画：fade / slide-up / slide-down / scale | string | slide-up |
| duration | 动画时长，毫秒；未传入时按全局动效时长区分进入与退出节奏 | number | undefined |
| animated | 启用动画；关闭后直接完成显隐 | boolean | true |
| appear | 首次挂载时播放进入动画 | boolean | false |
| mode | 仅 AuTransition：out-in / in-out，未传入时同时过渡 | string | undefined |
| tag | 仅 AuTransitionGroup：容器标签 | string | div |
| stagger | 仅 AuTransitionGroup：相邻子项进入间隔，毫秒；最多按前 18 项递增 | number | 30 |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| after-enter | 进入完成 | (element) |
| after-leave | 退出完成 | (element) |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 需要过渡的元素 |
