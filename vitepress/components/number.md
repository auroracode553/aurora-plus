<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import NumberBasic from '../.vitepress/theme/examples/number/NumberBasic.vue';
import exampleSource from '../.vitepress/theme/examples/number/NumberBasic.vue?demo-source';
</script>

# Number 滚动数字

逐位滚动显示数值，继承容器字号。

## 基础用法

<DemoBlock :source="exampleSource">
  <NumberBasic />
</DemoBlock>

## Number API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 显示数值。空值或非有限数值显示 `—` | number | null |
| precision | 小数位数，0–20 | number | 0 |
| grouping | 启用千分位分组 | boolean | true |
| locale | 地区设置决定分隔符，数字使用 0–9。无效设置使用 en-US | string | en-US |
| animated | 启用滚动过渡 | boolean | true |
