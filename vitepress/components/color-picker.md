<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import ColorPickerBasic from '../.vitepress/theme/examples/color-picker/ColorPickerBasic.vue';
import colorPickerBasicSource from '../.vitepress/theme/examples/color-picker/ColorPickerBasic.vue?demo-source';
import ColorPickerFixed from '../.vitepress/theme/examples/color-picker/ColorPickerFixed.vue';
import colorPickerFixedSource from '../.vitepress/theme/examples/color-picker/ColorPickerFixed.vue?demo-source';
</script>

# ColorPicker 颜色选择器

`AuColorPicker` 用于取色，`AuColorSwatch` 用于独立的预设色块。

## 自定义颜色（默认）

默认模式通过画板取色，不提供颜色文本输入框。

<DemoBlock title="自定义颜色：不传 type" :source="colorPickerBasicSource">
  <ColorPickerBasic />
</DemoBlock>

## 固定色板

设置 `type="fixed"` 使用固定色板。选择后关闭色板并将焦点还给触发按钮。

<DemoBlock title="固定色板：type=fixed" :source="colorPickerFixedSource">
  <ColorPickerFixed />
</DemoBlock>

## ColorPicker API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 当前颜色，支持三位/六位 HEX 或 rgb(r, g, b)，更新时输出六位 HEX | string | #000000 |
| type | 空值为自定义颜色；fixed 为固定色板 | '' / fixed | '' |
| colors | 固定色板颜色。对象项的 `name` 用于无障碍标签及可选提示 | Array&lt;string &#124; { name: string; color: string }&gt; | 内置 12 色 |
| fallback | 当前值无效时的显示颜色；自身无效时使用白色 | string | #ffffff |
| size | 控件直径与 [Input 的单行高度](/components/input#尺寸) 一致 | small / default / large | default |
| disabled | 是否禁用 | boolean | false |
| showTooltip | 显式开启内置操作提示 | boolean | false |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 颜色变化 | (value) |
| input | 画板拖动、键盘调整或选择固定色时触发 | (value, event) |
| change | 画板拖动结束、键盘调整提交或选择固定色时触发 | (value, event) |
| focus | 触发控件获得焦点 | (event) |
| blur | 触发控件失去焦点 | (event) |

### Exposes

| 方法或属性 | 说明 |
| --- | --- |
| focus(options?) | 聚焦颜色选择控件 |
| inputRef | 颜色选择触发按钮引用 |

只支持不透明颜色。画板支持 Tab 聚焦滑块和方向键调色，固定色板支持 Tab 聚焦色块和 Enter / Space 选色。按 Escape 关闭并返回触发按钮，点击外部也可关闭。关闭画板保留已选颜色。

## ColorSwatch API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| color | 色块显示及 select 回传的 CSS 颜色 | string | #000000 |
| selected | 是否显示选中环和勾选标识 | boolean | false |
| size | 尺寸 | small / default / large | default |
| disabled | 是否禁用 | boolean | false |
| showTooltip | 显式开启内置操作提示 | boolean | false |
| title | 自定义原生提示文字 | string | '' |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| select | 选择色块 | (color) |
| click | 点击色块 | (event) |
