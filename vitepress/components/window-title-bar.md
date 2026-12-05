---
platforms: [electron]
---

<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import WindowTitleBarBasic from '../.vitepress/theme/examples/window-title-bar/WindowTitleBarBasic.vue';
import windowTitleBarBasicSource from '../.vitepress/theme/examples/window-title-bar/WindowTitleBarBasic.vue?demo-source';
</script>

# WindowTitleBar 窗口标题栏

用于 Electron 桌面窗口。自绘按钮发出窗口操作事件，由宿主执行。

## 基础用法

<DemoBlock
  title="受控窗口状态"
  :source="windowTitleBarBasicSource"
>
  <WindowTitleBarBasic />
</DemoBlock>

## Windows 原生窗口控件

在 Electron 主进程配置标题栏适配器。Windows 11 的贴靠布局由系统设置控制。

```js
// Electron 主进程
import { app, BrowserWindow } from 'electron';
import { createElectronWindowTitleBar } from 'aurora-plus/electron';

app.whenReady().then(() => {
  const titleBar = createElectronWindowTitleBar();
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    ...titleBar.windowOptions,
  });
  titleBar.bind(win);
  win.loadFile('index.html');
});
```

启用 Window Controls Overlay 后，组件自动为原生控件留出空间并隐藏自绘按钮和 `controls` 插槽。宿主管理原生控件，标题双击仍由 `maximizeOnDoubleClick` 与 `maximizeDisabled` 控制。

### Electron 适配器 API

`createElectronWindowTitleBar({ nativeTitleBar = false } = {})` 在主进程返回 `{ windowOptions, bind }`。

- `windowOptions` 提供 `BrowserWindow` 选项。Windows 使用原生覆盖区，其他平台使用自绘控件。设置 `nativeTitleBar: true` 时使用完整系统标题栏，页面里省略 `AuWindowTitleBar`。
- 创建窗口后调用 `bind(win, { onCloseRequested } = {})`，再注册应用的 `close` 监听。`bind` 同步主题，在原生控件或系统菜单请求关闭时调用 `onCloseRequested`，并返回解绑函数。窗口销毁时自动解绑，应用的 `close` 处理仍负责决定是否关闭。

## 受限高度视图中的按钮提示

Teleport 不能超出宿主视图边界。受限高度下可通过 `tooltip-open-change` 扩展或收回视图；使用自定义 `controls` 插槽时，由插槽内容管理提示。

## WindowTitleBar API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 窗口标题 | string / number | '' |
| iconSrc | 应用图标 URL；有 icon 插槽时可省略 | string | '' |
| iconAlt | 应用图标的 alt 属性 | string | '' |
| showIcon | 没有图标内容时仍保留图标区域，适合异步加载图标 | boolean | false |
| maximized | 当前是否为最大化状态 | boolean | false |
| draggable | 是否启用标题栏拖拽区域 | boolean | true |
| controlsPosition | 控制区域位于标题栏起点或终点 | 'start' / 'end' | end |
| maximizeOnDoubleClick | 双击标题区域时是否触发 toggle-maximize | boolean | true |
| showMinimize | 是否显示最小化按钮 | boolean | true |
| showMaximize | 是否显示最大化/还原按钮 | boolean | true |
| showClose | 是否显示关闭按钮 | boolean | true |
| minimizeDisabled | 是否禁用最小化按钮 | boolean | false |
| maximizeDisabled | 是否禁用最大化按钮与标题双击最大化 | boolean | false |
| closeDisabled | 是否禁用关闭按钮 | boolean | false |
| showTooltips | 显式开启标题及控制按钮提示 | boolean | false |
| tooltipPlacement | 控制按钮提示方向 | string | bottom |
| tooltipShowAfter | 控制按钮提示延迟，单位 ms | number | 220 |
| minimizeLabel | 最小化按钮提示 | string | 最小化 |
| maximizeLabel | 最大化按钮提示 | string | 最大化 |
| restoreLabel | 还原按钮提示 | string | 还原 |
| closeLabel | 关闭按钮提示 | string | 关闭 |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| minimize | 请求最小化窗口 | (event: MouseEvent) |
| toggle-maximize | 请求切换最大化/还原状态 | (event: MouseEvent) |
| close | 请求关闭窗口 | (event: MouseEvent) |
| icon-click | 单击应用图标 | (event: MouseEvent) |
| title-double-click | 双击标题区域；先于自动的 toggle-maximize 发出 | (event: MouseEvent) |
| tooltip-open-change | 至少一个默认按钮提示准备显示时为 true，全部退场或卸载后为 false | (open: boolean) |

### Slots

| 插槽名 | 说明 | 插槽参数 |
| --- | --- | --- |
| icon | 自定义应用图标 | { iconSrc, iconAlt } |
| title | 自定义标题内容 | { title } |
| controls-before | 在窗口控制按钮前添加无拖拽交互区 | { maximized, requestMinimize, requestToggleMaximize, requestClose } |
| controls | 完全替换默认窗口控制区域 | { maximized, requestMinimize, requestToggleMaximize, requestClose } |
| minimize-icon | 自定义最小化图标 | — |
| maximize-icon | 自定义最大化图标 | — |
| restore-icon | 自定义还原图标 | — |
| close-icon | 自定义关闭图标 | — |
