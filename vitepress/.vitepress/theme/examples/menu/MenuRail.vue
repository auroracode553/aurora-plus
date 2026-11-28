<template>
  <div class="rail-demo">
    <div class="rail-demo__box">
      <div class="rail-demo__menu">
        <AuMenu v-model="activeItem" mode="rail">
          <AuMenuItem index="dashboard" label="总览" :icon="IconLayoutDashboard">总览</AuMenuItem>
          <AuMenuItem index="market" label="行情" :icon="IconChartLine">行情</AuMenuItem>
          <AuMenuItem index="watchlist" label="自选" :icon="IconStar" badge="3">自选</AuMenuItem>
          <AuMenuItem index="analysis" label="分析" :icon="IconChartHistogram">分析</AuMenuItem>
          <AuMenuItem index="account" label="账户" :icon="IconUserCircle">账户</AuMenuItem>

          <template #bottom>
            <AuMenuItem index="notifications" label="通知" :icon="IconBell" badge="5" />
            <AuMenuItem index="settings" label="设置" :icon="IconSettings" />
          </template>
        </AuMenu>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { AuMenu, AuMenuItem } from 'aurora-plus';
import {
  IconBell,
  IconChartHistogram,
  IconChartLine,
  IconLayoutDashboard,
  IconSettings,
  IconStar,
  IconUserCircle,
} from 'aurora-plus/icons';

const activeItem = ref('dashboard');
</script>

<style scoped>
.rail-demo {
  width: min(100%, 300px);
}

.rail-demo__box {
  box-sizing: border-box;
  width: 100%;
  height: 460px;
  padding: 10px;
  border: 1px solid rgba(105, 123, 154, 0.13);
  border-radius: 12px;
}

.rail-demo__menu {
  height: 100%;
}

</style>
