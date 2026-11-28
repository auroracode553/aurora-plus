<template>
  <div class="tabs-demo">
    <section class="tabs-demo__group">
      <h4>默认分段式</h4>
      <AuTabs v-model="view" :items="views" />
      <div class="tabs-demo__panel">
        <strong>{{ viewContent.title }}</strong>
        <span>{{ viewContent.description }}</span>
      </div>
    </section>
    <section class="tabs-demo__group">
      <h4>Simple 简约式</h4>
      <AuTabs v-model="activeTab" :items="tabs" type="simple" />
      <div class="tabs-demo__panel">
        <strong>{{ activeContent.title }}</strong>
        <span>{{ activeContent.description }}</span>
      </div>
    </section>
    <section class="tabs-demo__group">
      <h4>Connected 连体式</h4>
      <AuTabs v-model="accountMode" :items="accountTabs" type="connected" aria-label="表单类型" />
      <div class="tabs-demo__panel">
        <strong>{{ accountMode === 'login' ? '账号登录' : '注册申请' }}</strong>
      </div>
    </section>
    <section class="tabs-demo__group">
      <h4>等宽与自定义值字段</h4>
      <p>两种外观共用数字值，明细项禁用。</p>
      <AuTabs v-model="filledTab" :items="keyedTabs" value-key="id" type="default" fill
        @select="recordSelect" @change="recordChange" />
      <AuTabs v-model="filledTab" :items="keyedTabs" value-key="id" type="simple" fill
        @select="recordSelect" @change="recordChange" />
      <div class="tabs-demo__events">
        <span>当前值：{{ filledTab }}</span>
        <span>select：{{ selectedEvent }}；触发 {{ selectCount }} 次</span>
        <span>change：{{ changedEvent }}</span>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { AuTabs } from 'aurora-plus';

const view = ref('overview');
const views = [
  { value: 'overview', label: '概览' },
  { value: 'trend', label: '走势' },
  { value: 'details', label: '明细' },
  { value: 'history', label: '记录' },
];
const viewContents = {
  overview: { title: '概览', description: '汇总当前内容的主要信息。' },
  trend: { title: '走势', description: '查看按时间排列的变化。' },
  details: { title: '明细', description: '阅读当前内容的完整明细。' },
  history: { title: '记录', description: '查看已经保存的内容记录。' },
};
const viewContent = computed(() => viewContents[view.value]);

const activeTab = ref('files');
const tabs = [
  { value: 'files', label: '文件', title: '当前项目文件' },
  { value: 'recent', label: '最近', title: '最近打开的内容' },
  { value: 'outline', label: '大纲', title: '当前文档结构' },
  { value: 'locked', label: '已锁定', disabled: true },
];
const content = {
  files: { title: '文件', description: '浏览当前项目中的 Markdown 文件。' },
  recent: { title: '最近', description: '快速回到最近打开的文档。' },
  outline: { title: '大纲', description: '按标题层级浏览当前文档。' },
};
const activeContent = computed(() => content[activeTab.value]);

const accountMode = ref('login');
const accountTabs = [
  { value: 'login', label: '账号登录' },
  { value: 'register', label: '注册申请' },
];

const filledTab = ref(10);
const keyedTabs = [
  { id: 10, label: '概览' },
  { id: 20, label: '走势' },
  { id: 30, label: '明细', disabled: true },
  { id: 40, label: '记录' },
];
const selectedEvent = ref('尚未选择');
const changedEvent = ref('尚未变化');
const selectCount = ref(0);
function recordSelect(value, item) {
  selectedEvent.value = `${value}（${item.label}）`;
  selectCount.value += 1;
}
function recordChange(value, previousValue) {
  changedEvent.value = `${previousValue} → ${value}`;
}
</script>

<style scoped>
.tabs-demo {
  display: grid;
  width: min(100%, 560px);
  gap: 20px;
}

.tabs-demo__group { display: grid; min-width: 0; gap: 8px; }
.tabs-demo__group h4, .tabs-demo__group p { margin: 0; }
.tabs-demo__group h4 { color: var(--au-color-text-primary); font-size: var(--au-font-size-base); }
.tabs-demo__group p, .tabs-demo__events { color: var(--au-color-text-secondary); font-size: var(--au-font-size-small); }
.tabs-demo__events { display: grid; gap: 3px; }

.tabs-demo__panel {
  display: grid;
  min-height: 92px;
  padding: 18px 12px;
  gap: 5px;
  color: var(--au-color-text-primary);
}

.tabs-demo__panel span {
  color: var(--au-color-text-secondary);
  font-size: var(--au-font-size-small);
}
</style>
