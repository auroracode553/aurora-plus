# 快速开始

## 安装

```bash
npm install aurora-plus
```

## 完整安装

```js
import { createApp } from 'vue';
import AuroraPlus from 'aurora-plus';
import 'aurora-plus/style.css';
import App from './App.vue';

createApp(App).use(AuroraPlus).mount('#app');
```

完整安装后，可以直接在模板中使用 `AuButton` 等组件，并通过 `$message`、`$messageBox` 和 `$confirm` 调用反馈服务。

组件通过公共根节点类 `au` 统一关闭浏览器原生触摸高亮，内部元素继承该设置；独立浮层使用自身的公共根节点。触屏操作保留组件原有的按压、选中和焦点反馈。

明暗主题通过 `setAuroraTheme` 切换，页面画布使用全局变量 `--au-color-background-page`，用法见[主题配置](./theme.md#页面背景)。

## 操作提示

组件内置的悬停、焦点及点击后提示默认关闭，原生 `title` 提示也须显式开启。需要时设置 `show-tooltip`；窗口标题栏使用 `show-tooltips`。按钮的 `title`、抽屉的 `close-label` 等文字仍可提供无障碍名称，单独设置这些文字不会开启气泡。

```vue
<script setup>
import { ref } from 'vue';
const open = ref(false);
</script>

<template>
  <AuButton title="刷新数据">刷新</AuButton>
  <AuButton show-tooltip title="刷新数据">刷新</AuButton>
  <AuButton @click="open = true">打开详情</AuButton>
  <AuDrawer v-model="open" show-tooltip title="详情" />
  <AuWindowTitleBar show-tooltips title="工作台" />
</template>
```

显式使用 `AuTooltip` 或 `AuHelpTooltip` 表示主动添加说明，按各自属性控制显示；表单校验、错误消息和操作确认沿各自机制展示。

## 按需导入

```vue
<script setup>
import { AuButton, AuMessage } from 'aurora-plus';
import 'aurora-plus/style.css';

function save() {
  AuMessage.success('保存成功');
}
</script>

<template>
  <AuButton type="primary" @click="save">保存</AuButton>
</template>
```

## 使用图标

```vue
<script setup>
import { AuButton } from 'aurora-plus';
import { IconBold } from 'aurora-plus/icons';
</script>

<template>
  <AuButton :icon="IconBold">加粗</AuButton>
</template>
```

图标从 `aurora-plus/icons` 具名导入，库提供的异步组件在首次渲染图标时加载共享实现，后续图标复用该实现，相同图标的多个实例共享组件加载结果，无需调用方封装或安装其他图标包。完整安装注册 `AuIcon` 等 UI 组件，不会把全部 `Icon*` 图标自动注册到应用，直接传入所用图标即可。需要少量图标时使用具名导入，不遍历或批量注册完整图标集合。完整用法和 `AuIcon` API 见 [Icon 图标](/components/icon)。

## 可用平台

组件文档顶部显示适用平台。通用组件支持浏览器和 Electron；[WindowTitleBar 窗口标题栏](/components/window-title-bar) 用于 Electron 桌面窗口，文档示例可在浏览器中正常预览外观与按钮交互，实际窗口操作由 Electron 宿主处理。

浏览器和 Electron 渲染进程使用普通 `aurora-plus` 组件入口；窗口原生控件适配器从 `aurora-plus/electron` 导入，仅在 Electron 主进程使用。普通组件入口不会加载 `electron` 模块，浏览器项目无需配置 Electron 依赖或垫片。完整的主进程接入方式见窗口标题栏文档。
