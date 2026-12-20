<script setup>
import { AuEdgeBar } from 'aurora-plus';

const rows = [1, 2, 3, 4, 5, 6, 7, 8];
</script>

<template>
  <div class="edge-bar-example">
    <AuEdgeBar class="edge-bar-example__bar">顶部操作区</AuEdgeBar>
    <div v-for="row in rows" :key="row" class="edge-bar-example__row">滚动内容 {{ row }}</div>
  </div>
</template>

<style scoped>
.edge-bar-example { height: 200px; overflow: auto; border: 1px solid var(--au-color-border-subtle); border-radius: 8px; }
.edge-bar-example__bar { padding: 8px 12px; }
.edge-bar-example__row { padding: 10px 12px; color: var(--au-color-text-default); }
</style>
