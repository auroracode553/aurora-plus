<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import ProgressBasic from '../.vitepress/theme/examples/progress/ProgressBasic.vue';
import exampleSource from '../.vitepress/theme/examples/progress/ProgressBasic.vue?demo-source';
</script>

# Progress 进度

## 基础用法

<DemoBlock :source="exampleSource">
  <ProgressBasic />
</DemoBlock>

## Progress API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| percentage | 进度百分比，范围 0–100。非有限值按 0 处理 | number | 0 |
| type | 类型：line / circle / ticks | string | line |
| status | 语义状态：空字符串 / success / warning / danger | string | '' |
| showText | 显示文字 | boolean | true |
| format | 文字格式化函数 | (percentage) => string | null |
| width | 圆环和刻度环宽度，正数像素值 | number | 96 |
| strokeWidth | 线形高度或圆环描边宽度，范围 1–20px | number | 4 |
| ticks | 刻度数量，限制在 4–120 | number | 60 |
| animated | 启用进度过渡 | boolean | true |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 进度文字，参数 `{ percentage }` |
