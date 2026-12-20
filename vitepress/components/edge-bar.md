<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import EdgeBarBasic from '../.vitepress/theme/examples/edge-bar/EdgeBarBasic.vue';
import exampleSource from '../.vitepress/theme/examples/edge-bar/EdgeBarBasic.vue?demo-source';
</script>

# EdgeBar 贴边栏

`AuEdgeBar` 为贴边/吸顶栏提供统一的浅玻璃表面、细分隔线和定位方式，内容放在默认插槽。滚动正文从栏下方透出。

## 基础用法

<DemoBlock :source="exampleSource">
  <EdgeBarBasic />
</DemoBlock>

## EdgeBar API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| placement | 贴边方向：top / bottom | string | top |
| attach | 定位方式：viewport 固定到视口、scroll 在滚动容器内吸顶或吸底 | string | scroll |
| divider | 显示贴边侧的细分隔线 | boolean | true |
| zIndex | 栏体层级 | number | 20 |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 栏内容 |

## 使用限制

- 表面覆盖率、磨砂与分隔线由主题层统一提供，不开放材质属性或档位。
- `attach="viewport"` 相对视口固定；`attach="scroll"` 由所属滚动容器决定吸附位置。安全区内边距等宿主布局值由调用方通过 `style` 传入。
