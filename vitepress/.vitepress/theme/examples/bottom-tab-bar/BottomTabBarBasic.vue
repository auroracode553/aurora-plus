<script setup>
import { ref } from 'vue';
import { AuBottomTabBar } from 'aurora-plus';

const icon = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%228%22 fill=%22black%22/%3E%3C/svg%3E';
const active = ref('home');
const items = [
  { value: 'home', label: '首页', icon, color: '#476FE8' },
  { value: 'selection', label: '选股', icon, color: '#8B5CF6' },
  { value: 'market', label: '行情', icon, color: '#EF4444' },
  { value: 'watchlist', label: '自选', icon, color: '#D97706' },
];
const rows = [1, 2, 3, 4, 5, 6];
</script>

<template>
  <div class="bottom-tab-bar-example">
    <div v-for="row in rows" :key="row" class="bottom-tab-bar-example__row">滚动内容 {{ row }}</div>
    <AuBottomTabBar
      v-model="active" :items="items"
      :style="{ position: 'absolute', inset: 'auto 0 0' }"
    />
  </div>
</template>

<style scoped>
.bottom-tab-bar-example { position: relative; height: 220px; overflow: hidden; border: 1px solid var(--au-color-border-subtle); border-radius: 8px; }
.bottom-tab-bar-example__row { padding: 10px 12px; color: var(--au-color-text-default); }
</style>
