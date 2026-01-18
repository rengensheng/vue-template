<template>
  <div class="divider" :class="{ 'divider-vertical': vertical }">
    <span v-if="content" class="divider-content">
      {{ content }}
    </span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  content?: string;
  vertical?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  vertical: false,
});
</script>

<style scoped>
.divider {
  position: relative;
  display: flex;
  align-items: center;
  margin: 16px 0;
  height: 1px;
  background-color: var(--border-color);
}

.divider-vertical {
  flex-direction: column;
  margin: 0 16px;
  width: 1px;
  height: auto;
  min-height: 60px;
}

.divider-content {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 8px;
  background-color: var(--bg-primary);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  border-radius: var(--radius-sm);
}

.divider-vertical .divider-content {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 4px 6px;
}
</style>
