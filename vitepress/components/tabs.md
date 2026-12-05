<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import TabsBasic from '../.vitepress/theme/examples/tabs/TabsBasic.vue';
import tabsBasicSource from '../.vitepress/theme/examples/tabs/TabsBasic.vue?demo-source';
</script>

# Tabs 标签页

## 基础用法

<DemoBlock
  title="默认分段式、简约式与连体式"
  :source="tabsBasicSource"
>
  <TabsBasic />
</DemoBlock>

用方向键、Home 和 End 在可用标签间切换。

## Tabs API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| showTooltip | 显式开启内置操作提示 | boolean | false |
| modelValue | 当前标签值 | string \| number | '' |
| type | `default` 分段式、`simple` 简约式、`connected` 连体式 | 'default' \| 'simple' \| 'connected' | default |
| items | 标签数组，支持 value、label、title、disabled | Array | [] |
| valueKey | 标签值字段名 | string | value |
| fill | 标签按钮等宽填满容器；分段式选中表面随按钮宽度，简约式下划线保持文字宽度 | boolean | false |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 当前值更新 | (value) |
| select | 点击或键盘选择可用标签；重复选择当前项也触发 | (value, item) |
| change | 当前值发生变化时触发 | (value, previousValue, item) |
