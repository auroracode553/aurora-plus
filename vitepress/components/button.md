<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import ButtonBasic from '../.vitepress/theme/examples/button/ButtonBasic.vue';
import ButtonMenu from '../.vitepress/theme/examples/button/ButtonMenu.vue';
import ButtonIcons from '../.vitepress/theme/examples/button/ButtonIcons.vue';
import buttonBasicSource from '../.vitepress/theme/examples/button/ButtonBasic.vue?demo-source';
import buttonMenuSource from '../.vitepress/theme/examples/button/ButtonMenu.vue?demo-source';
import buttonIconsSource from '../.vitepress/theme/examples/button/ButtonIcons.vue?demo-source';
</script>

# Button 按钮

## 基础用法

点击底部的「加载进度」查看分批载入示例数据的进度。

<DemoBlock
  title="类型与状态"
  :source="buttonBasicSource"
>
  <ButtonBasic />
</DemoBlock>

## 图标按钮

<DemoBlock :source="buttonIconsSource">
  <ButtonIcons />
</DemoBlock>

## 菜单式按钮

<DemoBlock
  :source="buttonMenuSource"
>
  <ButtonMenu />
</DemoBlock>

## Button API

### Attributes

| 属性 | 说明 | 类型 | 可选值 | 默认值 |
| --- | --- | --- | --- | --- |
| showTooltip | 显式开启内置操作提示 | boolean | — | false |
| title | 操作名称；showTooltip 开启时同时作为原生提示 | string | — | '' |
| type | 视觉类型 | string | default / primary / success / info / warning / danger / menu | default |
| selected | 是否选中 | boolean | — | undefined |
| selectedColor | menu 类型的选中颜色，背景由组件自动生成 | string | 十六进制、rgb()、rgba() 等颜色值 | '' |
| nativeType | 原生 button 的 type | string | button / submit / reset | button |
| icon | 图标组件 | Component | — | null |
| circle | 是否为圆形图标按钮 | boolean | — | false |
| disabled | 是否禁用 | boolean | — | false |
| loading | 加载期间禁用按钮 | boolean | — | false |
| progress | `loading` 时按实际百分比从左向右填充。省略时只显示静态加载态 | number / null | 0–100 | null |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| click | 按钮可用且不处于加载状态时触发 | (event: MouseEvent) |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 按钮文字或其他内容 |
| icon | 覆盖 icon 属性对应的默认图标 |
