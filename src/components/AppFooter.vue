<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { profile } from '@/data/portfolio'
</script>
<template>
  <footer>
    <p>© {{ new Date().getFullYear() }} {{ profile.name }}<span> · Built with Vue.js</span></p>
    <a href="#home" class="text-link"><ArrowLeft :size="17" /> Back to start</a>
  </footer>
</template>
<style scoped>
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--line);
  padding: 3svh 0 0;
  margin-top: 6svh;
}
p {
  font: 12px var(--body);
  color: var(--muted);
}
@media (max-width: 620px) {
  span {
    display: none;
  }
  .text-link {
    font-size: 13px;
  }
}
</style>
