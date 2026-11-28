<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import MenuBarBasic from '../.vitepress/theme/examples/menu-bar/MenuBarBasic.vue';
import menuBarBasicSource from '../.vitepress/theme/examples/menu-bar/MenuBarBasic.vue?demo-source';
</script>

# MenuBar 应用菜单栏

`AuMenuBar` 用于桌面应用窗口顶部的命令菜单。

## 外观

菜单栏高 30px，与窗口标题栏共用贴边玻璃表面。顶部按钮高 26px，根下拉面板与菜单栏间隔 4px。

顶部「文件」「编辑」等按钮与下拉菜单中的各级菜单项统一使用 **5px** 圆角。悬停、展开、活动、按压和键盘聚焦时沿用同一圆角，顶部按钮的悬停和展开样式与菜单项的悬停和活动样式一致。下拉面板与各级子菜单面板的外轮廓使用 **10px** 圆角。

二级及更深层菜单支持横向和斜向移入：面板之间的 3px 间距可连续通过，离开父项或菜单面板后保留 240ms，重新进入父项或子菜单会取消关闭。鼠标朝已展开子菜单移动时，经过相邻项最多暂缓切换 320ms；移出通道或反向移动即响应新项。键盘聚焦和右方向键立即展开，禁用项不展开子菜单；点击命令、点击外部或按 Esc 仍立即关闭。视口宽度不超过 480px 时，子菜单在当前面板内展开。

## 基础用法

<DemoBlock
  title="桌面应用菜单"
  :source="menuBarBasicSource"
>
  <MenuBarBasic />
</DemoBlock>

### 菜单项结构

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| label | 菜单或命令名称 | string |
| command | 业务命令标识 | unknown |
| children | 子菜单项 | Array |
| icon | 菜单项前导图标 | Component |
| accelerator | 仅用于展示的快捷键提示 | string |
| disabled | 是否禁用 | boolean |
| type | checkbox 表示复选命令，separator 表示分隔线 | string |
| checked | 复选命令是否选中 | boolean |

## MenuBar API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 根菜单及 children 命令项 | Array | [] |
| draggable | 将根菜单后的空白区域设为窗口拖拽区 | boolean | false |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| select | 选择可执行叶子菜单项 | (item) |
| open | 打开根菜单 | (item, index) |
| close | 关闭根菜单 | (item, index) |
