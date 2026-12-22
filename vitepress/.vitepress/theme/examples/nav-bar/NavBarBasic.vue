<script setup>
import { AuNavBar } from 'aurora-plus';

const rows = [1, 2, 3, 4, 5];
</script>

<template>
  <div class="nav-bar-example">
    <div v-for="row in rows" :key="row" class="nav-bar-example__row">滚动内容 {{ row }}</div>
    <AuNavBar
      class="nav-bar-example__bar" type="mobile" inset-top="0px" title="行情"
      :style="{ position: 'absolute', inset: '0 0 auto' }"
    >
      <template #leading>
        <span class="nav-bar-example__action">···</span>
      </template>
      <template #actions>
        <span class="nav-bar-example__action">铃</span>
      </template>
    </AuNavBar>
  </div>
</template>

<style scoped>
.nav-bar-example { position: relative; height: 220px; overflow: hidden; border: 1px solid var(--au-color-border-subtle); border-radius: 8px; }
.nav-bar-example__row { padding: 10px 12px; color: var(--au-color-text-default); }
.nav-bar-example__action { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: var(--au-color-surface-raised); color: var(--au-color-text-primary); font-size: 13px; }
</style>
