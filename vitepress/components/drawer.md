<script setup>
import DemoBlock from '../.vitepress/theme/components/DemoBlock.vue';
import DrawerBasic from '../.vitepress/theme/examples/drawer/DrawerBasic.vue';
import drawerBasicSource from '../.vitepress/theme/examples/drawer/DrawerBasic.vue?demo-source';
</script>

# Drawer 抽屉

从视口边缘打开的对话面板。

## 基础用法

<DemoBlock
  title="编辑项目设置"
  :source="drawerBasicSource"
>
  <DrawerBasic />
</DemoBlock>

## 移动端底部抽屉

设置 `type="mobile"` 启用移动端样式。抽屉从视口底部全宽展开，默认高度随内容变化，内容较长时只滚动正文。按住顶部横条向下拖动至少 64 CSS 像素，且位移以下拉为主，松手后收起。下拉与关闭按钮共用 `beforeClose`。

`type` 由调用方根据界面选择，不自动随窗口宽度改变。`direction="btt"` 可以单独用于标准底部抽屉，移动端横条和手势由 `type="mobile"` 启用。

```vue
<script setup>
import { ref } from 'vue';

const open = ref(false);
</script>

<template>
  <AuButton @click="open = true">打开详情</AuButton>
  <AuDrawer v-model="open" type="mobile" title="详情">
    <p>正文内容</p>
  </AuDrawer>
</template>
```

## 固定工具区与标题操作

标题操作放入 `header-actions`，标签页或筛选控件放入 `toolbar`。工具区位于标题栏和正文之间，只有正文滚动；`withHeader=false` 不影响工具区。`toolbar` 不添加内边距，填满宽度的标签页可直接使用 `AuTabs fill`。

```vue
<script setup>
import { computed, ref } from 'vue';

const open = ref(false);
const activeTab = ref('all');
const tabs = [
  { value: 'all', label: '全部' },
  { value: 'saved', label: '已收藏' },
];
const records = ref([
  { id: 1, title: '设计资料', saved: true },
  { id: 2, title: '会议纪要', saved: false },
  { id: 3, title: '使用说明', saved: true },
]);
const visibleRecords = computed(() => activeTab.value === 'saved'
  ? records.value.filter(record => record.saved)
  : records.value);
</script>

<template>
  <AuButton @click="open = true">打开内容列表</AuButton>
  <AuDrawer v-model="open" title="内容列表" padding="compact">
    <template #header-actions>
      <span>{{ records.length }} 条</span>
      <AuPopconfirm title="确定清空全部内容？" @confirm="records = []">
        <template #reference>
          <AuButton type="danger" :disabled="!records.length">清空</AuButton>
        </template>
      </AuPopconfirm>
    </template>
    <template #toolbar>
      <AuTabs v-model="activeTab" :items="tabs" fill />
    </template>
    <p v-for="record in visibleRecords" :key="record.id">{{ record.title }}</p>
    <p v-if="!visibleRecords.length">暂无内容</p>
  </AuDrawer>
</template>
```

## Drawer API

### Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| showTooltip | 显式开启内置操作提示 | boolean | false |
| modelValue / v-model | 是否显示 | boolean | false |
| animated | 是否启用开合动画；false 时直接显示或隐藏，opened / closed 在对应界面更新完成时触发 | boolean | true |
| title | 默认标题 | string |  |
| type | 标准抽屉或移动端底部抽屉 | 'default' \| 'mobile' | default |
| direction | 标准抽屉的打开方向：ltr 左侧、rtl 右侧、ttb 顶部、btt 底部。mobile 固定从底部打开 | string | rtl |
| size | 水平方向为宽度，垂直方向为高度；数字转换为 px | string / number | 标准 min(420px, calc(100vw - 16px))，mobile 为 auto |
| padding | 内边距：default 保留默认标题、正文和底部留白；compact 同时收紧三处留白；none 仅取消正文留白，标题与底部保持默认。工具区始终无内边距 | 'default' \| 'compact' \| 'none' | 标准 default，mobile 为 compact |
| fullWidth | 左右侧抽屉铺满可用宽度，覆盖 size 与默认侧边留白，并移除圆角；上下抽屉不受影响 | boolean | false |
| modal | 是否启用透明模态交互层 | boolean | true |
| lockScroll | 显示期间是否锁定页面滚动 | boolean | true |
| teleported | 是否 Teleport 到 appendTo | boolean | true |
| appendTo | Teleport 目标节点或选择器 | string / object | body |
| viewportPadding | 抽屉交互层的视口内边距；支持 CSS padding 简写，数字转换为 px | string / number | 标准为 0，mobile 避让视口顶部安全区 |
| contentPadding | 面板内部整体留白；支持 CSS padding 简写，数字转换为 px。面板背景仍覆盖完整尺寸 | string / number | 标准为 0，mobile 避让左右和底部安全区 |
| closeOnClickModal | 点击模态交互层是否关闭 | boolean | true |
| closeOnPressEscape | 按 Escape 是否关闭 | boolean | true |
| showClose | 是否显示标题栏关闭按钮 | boolean | true |
| withHeader | 是否渲染标题栏；关闭后标题、关闭按钮、header 与 header-actions 插槽均不渲染 | boolean | true |
| closeLabel | 关闭按钮无障碍名称及可选提示 | string | 关闭抽屉 |
| destroyOnClose | 关闭过渡完成后是否销毁内容 | boolean | false |
| beforeClose | 关闭前守卫；接收 done，也支持返回布尔值或 Promise | (done) =&gt; void \| boolean \| Promise&lt;boolean&gt; | — |
| zIndex | 基础层级；嵌套时实际层级至少比父浮层高 1，内部浮层自动继承 | number | 10000 |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 组件内部请求关闭时更新绑定值 | (visible: boolean) |
| open | 开始打开时触发 | — |
| opened | 打开过渡结束后触发 | — |
| close | 组件内部触发关闭时调用，移动端下拉的原因为 swipe | (reason: DrawerCloseReason) |
| closed | 关闭过渡结束后触发 | — |
| before-close-error | beforeClose 抛出异常或 Promise reject | (error: unknown) |

### Slots

| 插槽名 | 作用域参数 | 说明 |
| --- | --- | --- |
| default | { close } | 抽屉正文 |
| header | { close } | 自定义标题栏内容 |
| header-actions | { close } | 标题或自定义 header 之后、关闭按钮之前的横排操作区；标题区域可收缩并完整换行 |
| toolbar | { close } | 标题栏和正文之间的固定工具区；不随正文滚动，未提供时不渲染 |
| footer | { close } | 底部操作区；未提供时不渲染 footer |

### Exposes

| 属性或方法 | 说明 |
| --- | --- |
| close(reason?) | 从组件实例主动关闭；默认 reason 为 api，仍会执行 beforeClose |
| drawerRef | 抽屉内容根元素引用 |
