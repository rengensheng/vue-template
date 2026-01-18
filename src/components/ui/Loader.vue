<template>
  <div class="loader" :class="{ 'loader-sm': size === 'sm', 'loader-lg': size === 'lg' }">
    <div class="loader-spinner">
      <div class="loader-spinner-inner"></div>
    </div>
    <span v-if="label" class="loader-label">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: "sm" | "md" | "lg";
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
});
</script>

<style scoped>
.loader {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
}

.loader-spinner {
  position: relative;
  width: 40px;
  height: 40px;
}

.loader-sm .loader-spinner {
  width: 24px;
  height: 24px;
}

.loader-lg .loader-spinner {
  width: 64px;
  height: 64px;
}

.loader-spinner-inner {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(--border-color);
  border-top-color: var(--accent-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loader-sm .loader-spinner-inner {
  border-width: 1.5px;
}

.loader-lg .loader-spinner-inner {
  border-width: 3px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loader-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.loader-sm .loader-label {
  font-size: 12px;
}

.loader-lg .loader-label {
  font-size: 16px;
}
</style>
