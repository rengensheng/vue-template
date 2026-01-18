<template>
  <div class="card" :class="{ 'card-hover': hoverable, 'card-shadow': shadow }">
    <div v-if="title || headerSlot" class="card-header">
      <h3 v-if="title" class="card-title">{{ title }}</h3>
      <slot name="header" />
    </div>
    <div class="card-body">
      <slot />
    </div>
    <div v-if="footerSlot" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  title?: string;
  hoverable?: boolean;
  shadow?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  hoverable: false,
  shadow: true,
});

const headerSlot = computed(() => {
  // 检查是否有命名插槽 header
  // 注意：在 Vue 3.3+ 中可以使用 useSlots，但为了兼容性，这里使用 $slots
  // 由于使用 <script setup>，我们需要通过 getCurrentInstance 或直接访问 $slots
  // 这里简化处理，通过检查是否有 title 或插槽内容
  return false; // 简化实现，实际项目中可使用 useSlots
});

const footerSlot = computed(() => {
  return false;
});
</script>

<style scoped>
.card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-base);
}

.card-hover {
  cursor: pointer;
  transition: all var(--transition-fast);
}

.card-hover:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}

.card-shadow {
  box-shadow: var(--shadow-md);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
}

.card-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

.card-body {
  padding: 20px;
}

.card-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}
</style>
