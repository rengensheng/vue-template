<template>
  <button class="theme-toggle" @click="toggleTheme" :title="theme === 'dark' ? '切换到亮色' : '切换到暗色'">
    <Sun v-if="theme === 'dark'" class="theme-icon" />
    <Moon v-if="theme === 'light'" class="theme-icon" />
    <span class="theme-label">{{ theme === 'dark' ? '亮色' : '暗色' }}</span>
  </button>
</template>

<script setup lang="ts">
import { Sun, Moon } from "lucide-vue-next";
import { useTheme } from "../../composables/useTheme";

const { theme, toggleTheme } = useTheme();
</script>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  outline: none;
}

.theme-toggle:hover {
  background-color: var(--bg-hover);
  border-color: var(--border-hover);
}

.theme-toggle:focus {
  box-shadow: var(--shadow-glow);
}

.theme-icon {
  width: 16px;
  height: 16px;
  color: currentColor;
}

.theme-label {
  white-space: nowrap;
}
</style>
