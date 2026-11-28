<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import TabsBasic from '../.vitepress/theme/examples/tabs/TabsBasic.vue';
import tabsBasicSource from '../.vitepress/theme/examples/tabs/TabsBasic.vue?demo-source';
</script>

# Tabs 标签页

`AuTabs` 用于同一内容区域内的并列视图切换。

## 基础用法

省略 `type` 时使用 `default` 分段式：浅色底轨与选中表面区分当前标签，默认高度为 36px，颜色随主题调整。`type="simple"` 使用透明底、文字下划线的简约样式。

<DemoBlock
  title="默认分段式与 Simple 简约式"
  :source="tabsBasicSource"
>
  <TabsBasic />
</DemoBlock>

`fill` 让按钮等宽填满可用宽度。分段式的选中表面覆盖整个按钮；简约式的下划线仍与文字等宽。切换标签时，选中指示层直接定位到当前标签。标签值支持字符串或数字，通过 `valueKey` 指定对应字段；禁用项不能被选择。方向键、Home 和 End 可在可用标签间切换。

## Tabs API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 当前标签值 | string \| number | '' |
| type | 外观类型；`default` 为分段式，`simple` 为简约式 | 'default' \| 'simple' | default |
| items | 标签数组，支持 value、label、title、disabled | Array | [] |
| valueKey | 标签值字段名 | string | value |
| fill | 标签按钮等宽填满容器；分段式选中表面随按钮宽度，简约式下划线保持文字宽度 | boolean | false |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 当前值更新 | (value) |
| select | 点击或键盘选择可用标签；重复选择当前项也触发 | (value, item) |
| change | 当前值发生变化时触发 | (value, previousValue, item) |
