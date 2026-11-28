<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import CardVariants from '../.vitepress/theme/examples/card/CardVariants.vue';
import cardVariantsSource from '../.vitepress/theme/examples/card/CardVariants.vue?demo-source';
import CardInteractive from '../.vitepress/theme/examples/card/CardInteractive.vue';
import cardInteractiveSource from '../.vitepress/theme/examples/card/CardInteractive.vue?demo-source';
</script>

# Card 卡片

## 类型

<DemoBlock
  title="三种卡片类型"
  :source="cardVariantsSource"
>
  <CardVariants />
</DemoBlock>

## 可交互卡片

使用 `tag="button"` 将卡片作为按钮。

<DemoBlock :source="cardInteractiveSource">
  <CardInteractive />
</DemoBlock>

## Card API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| tag | 根元素或动态组件 | string / Component | div |
| type | 卡片类型，可选 default / flat / subtle | string | default |
| padding | 内容留白，可选 none / compact / default / comfortable | string | default |
| hoverable | 开启悬停抬升 | boolean | false |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 卡片内容 |
