<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import IconGallery from '../.vitepress/theme/components/IconGallery.vue';
import IconBasic from '../.vitepress/theme/examples/icon/IconBasic.vue';
import iconBasicSource from '../.vitepress/theme/examples/icon/IconBasic.vue?demo-source';
</script>

# Icon 图标

从 `aurora-plus/icons` 具名导入图标，引入与加载规则见[使用图标](/guide/getting-started#使用图标)。

## 基础用法

<DemoBlock
  title="常用图标"
  :source="iconBasicSource"
>
  <IconBasic />
</DemoBlock>

## 图标集合

<IconGallery />

## 在 Aurora Plus 组件中使用

```vue
<script setup>
import { AuButton, AuDropdown } from 'aurora-plus';
import { IconDownload, IconSettings } from 'aurora-plus/icons';

const menuItems = [
  { id: 'download', label: '下载', icon: IconDownload },
  { id: 'settings', label: '设置', icon: IconSettings },
];
</script>

<template>
  <AuButton :icon="IconDownload">下载</AuButton>
  <AuDropdown :items="menuItems" />
</template>
```

## AuIcon API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| icon | 图标组件 | Component | null |
| color | 图标颜色 | string | '' |
| size | 根节点宽高及字号；数字会转换为 px | string / number | '' |
| strokeWidth | 图标描边宽度 | number | 2 |
