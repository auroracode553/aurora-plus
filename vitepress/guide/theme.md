# 主题配置

Aurora Plus 提供亮色与暗色主题配置，组件统一使用内置外观和动效。

按钮、表单、卡片、菜单、提示、弹窗和工具条共用高覆盖率的主题表面，默认底色覆盖率为 98%，保留轻微透色。磨砂仅用于浮层和贴边栏，普通控件与内容面板不模糊背景。深色主题使用石墨色底面，减少后方文字干扰；列表、正文容器和模态交互层仍保持透明继承。

## 暗色模式

运行时调用 `setAuroraTheme` 切换亮色和暗色：

```js
import { getAuroraTheme, setAuroraTheme } from 'aurora-plus';

setAuroraTheme('dark');
console.log(getAuroraTheme()); // dark

setAuroraTheme('light');
```

安装组件库时传入 `theme`，即可设置初始主题：

```js
import { createApp } from 'vue';
import AuroraPlus from 'aurora-plus';
import App from './App.vue';

createApp(App).use(AuroraPlus, { theme: 'dark' }).mount('#app');
```

有效值为 `light` 和 `dark`。传入无效值时不会修改当前设置。

## 页面背景

页面画布使用全局变量 `--au-color-background-page`，随库主题切换。`setAuroraTheme` 的第二个参数可指定主题容器，默认使用页面根元素；业务页面直接引用库变量，不重复维护明暗背景值。

```css
body {
  background: var(--au-color-background-page);
  color: var(--au-color-text-primary);
}
```

页面画布与组件表面分别取色：菜单、卡片和浮层继续使用已有的表面变量，保留内容层次；次级表面与交互反馈保持各自语义。可用颜色变量见[颜色](./colors.md)。
