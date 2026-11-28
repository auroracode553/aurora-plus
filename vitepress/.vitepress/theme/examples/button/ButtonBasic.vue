<template>
  <div class="button-demo">
    <div class="au-doc-row">
      <AuButton
        v-for="button in buttonTypes"
        :key="button.type"
        :type="button.type"
      >
        {{ button.label }}
      </AuButton>
    </div>

    <div class="au-doc-row">
      <AuButton :icon="IconX">带图标</AuButton>
      <AuButton :icon="IconX" circle aria-label="关闭" />
      <AuButton disabled>禁用按钮</AuButton>
    </div>

    <div class="au-doc-row">
      <AuButton type="primary" :loading="loading" :progress="progress" @click="startLoading">
        加载进度 {{ progress }}%
      </AuButton>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { AuButton } from 'aurora-plus';
import { IconX } from 'aurora-plus/icons';

const buttonTypes = [
  { type: 'default', label: '默认按钮' },
  { type: 'primary', label: '主要按钮' },
  { type: 'success', label: '成功按钮' },
  { type: 'warning', label: '警告按钮' },
  { type: 'danger', label: '危险按钮' },
  { type: 'info', label: '信息按钮' },
];

const batches = [
  ['Button', 'Icon'],
  ['Input', 'Select', 'Checkbox'],
  ['Table', 'VirtualList'],
  ['Progress', 'Dialog', 'Tabs'],
];
const totalItems = batches.flat().length;
const loading = ref(false);
const loadedItems = ref([]);
const progress = computed(() => Math.round(loadedItems.value.length / totalItems * 100));
let batchTimer;

function receiveBatch(index) {
  if (index === batches.length) {
    loading.value = false;
    return;
  }
  loadedItems.value.push(...batches[index]);
  batchTimer = globalThis.setTimeout(() => receiveBatch(index + 1), 500);
}

function startLoading() {
  if (loading.value) return;
  loading.value = true;
  loadedItems.value = [];
  batchTimer = globalThis.setTimeout(() => receiveBatch(0), 500);
}

onBeforeUnmount(() => globalThis.clearTimeout(batchTimer));
</script>
