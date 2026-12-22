<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import TabBarBasic from '../.vitepress/theme/examples/tab-bar/TabBarBasic.vue';
import exampleSource from '../.vitepress/theme/examples/tab-bar/TabBarBasic.vue?demo-source';
</script>

# TabBar 标签栏

`AuTabBar` 提供贴边固定的一级导航标签栏，按下与滑动只预览选中色，松手才提交选中值。栏体复用 `AuEdgeBar` 的浅玻璃表面；贴哪一侧边缘由 `placement` 决定，默认底部。

## 基础用法

<DemoBlock :source="exampleSource">
  <TabBarBasic />
</DemoBlock>

## TabBar API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue / v-model | 当前选中项的值 | string / number | '' |
| items | 标签项数组：`{ value, label, icon, color }`，`icon` 为图标 URL，`color` 为选中图标色 | array | [] |
| valueKey | 取项值的字段名 | string | value |
| placement | 栏体贴哪一侧边缘 | `'bottom' \| 'top'` | bottom |
| zIndex | 栏体层级 | number | 40 |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 松手提交选中项 | (value) |
| change | 松手提交选中项 | (value) |
| select | 松手提交选中项 | (value) |

## 使用限制

- 指针按下与横向滑动只更新颜色预览，松手在有效项提交，移出范围取消；键盘激活直接提交。
- 栏体最小高 64px、图标 22px、文字 12px。系统安全区等宿主布局值由调用方通过 `style` 的 `paddingBottom` 传入。
- 表面覆盖率、磨砂与分隔线由主题层统一提供，不开放材质属性或档位。
