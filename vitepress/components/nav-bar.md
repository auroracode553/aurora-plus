<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import NavBarBasic from '../.vitepress/theme/examples/nav-bar/NavBarBasic.vue';
import exampleSource from '../.vitepress/theme/examples/nav-bar/NavBarBasic.vue?demo-source';
</script>

# NavBar 顶部导航栏

`AuNavBar` 是一级页顶部的操作栏：左侧 `#leading`、中间标题或默认插槽、右侧 `#actions`，栏体不铺整片实色磨砂，只用上浓下淡的渐层模糊，正文从栏下方自然透出。形态由 `type` 决定，当前提供移动端形态。

## 基础用法

<DemoBlock :source="exampleSource">
  <NavBarBasic />
</DemoBlock>

## NavBar API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 栏体形态，当前仅 `'mobile'` | string | mobile |
| title | 栏标题；需要自定义中间内容时改用默认插槽 | string | '' |
| attach | <code>scroll</code> 随页面内容吸顶；<code>viewport</code> 脱离滚动容器的常驻栏 | string | viewport |
| zIndex | 栏体层级 | number | 30 |
| insetTop | 顶部系统安全区，宿主有安全区变量时传入替换 | string | env(safe-area-inset-top, 0px) |
| padBottom | 操作行下方的额外留白，默认不留 | string | 0px |

### Slots

| 插槽 | 说明 |
| --- | --- |
| leading | 左端操作位（图标按钮、返回键等） |
| default | 中间内容；有 `title` 时排在标题之后，可放搜索框等控件 |
| actions | 右端操作位（消息、角标等） |

## 使用限制

- 栏体高度固定 38px 操作行加 `insetTop` 安全区，组件自身不追加顶部留白；页面首行净空由调用方按「安全区 + 38px」预留。
- 页面内吸顶时传 `attach="scroll"`，并用页面样式抵消内容首行内边距，避免栏下出现空档。
- 渐层模糊的覆盖率、磨砂与淡出方向由组件与主题层统一提供，不开放材质属性或档位。
