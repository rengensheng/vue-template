<template>
  <span
    class="badge"
    :class="[
      `badge-${variant}`,
      `badge-${size}`,
      { 'badge-outline': outline, 'badge-pill': pill }
    ]"
  >
    <span v-if="icon" class="badge-icon">
      <component :is="icon" />
    </span>
    <span class="badge-content">
      <slot>{{ content }}</slot>
    </span>
  </span>
</template>

<script setup lang="ts">
interface Props {
  content?: string;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: any;
  outline?: boolean;
  pill?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  content: "",
  variant: "primary",
  size: "md",
  outline: false,
  pill: false,
});
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background-color: var(--bg-card);
  color: var(--text-primary);
  transition: all var(--transition-fast);
  white-space: nowrap;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.badge:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-hover);
}

/* 徽章变体 */
.badge-primary {
  background-color: var(--accent-primary);
  border-color: var(--accent-primary);
  color: white;
}

.badge-primary:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.badge-secondary {
  background-color: var(--accent-secondary);
  border-color: var(--accent-secondary);
  color: white;
}

.badge-secondary:hover {
  background-color: var(--accent-secondary);
  opacity: 0.9;
  border-color: var(--accent-secondary);
}

.badge-success {
  background-color: var(--accent-success);
  border-color: var(--accent-success);
  color: white;
}

.badge-success:hover {
  background-color: var(--accent-success);
  opacity: 0.9;
  border-color: var(--accent-success);
}

.badge-warning {
  background-color: var(--accent-warning);
  border-color: var(--accent-warning);
  color: white;
}

.badge-warning:hover {
  background-color: var(--accent-warning);
  opacity: 0.9;
  border-color: var(--accent-warning);
}

.badge-danger {
  background-color: var(--accent-danger);
  border-color: var(--accent-danger);
  color: white;
}

.badge-danger:hover {
  background-color: var(--accent-danger);
  opacity: 0.9;
  border-color: var(--accent-danger);
}

/* 轮廓样式 */
.badge-outline {
  background-color: transparent;
}

.badge-outline.badge-primary {
  color: var(--accent-primary);
  background-color: transparent;
}

.badge-outline.badge-primary:hover {
  background-color: var(--accent-primary);
  color: white;
}

.badge-outline.badge-secondary {
  color: var(--accent-secondary);
  background-color: transparent;
}

.badge-outline.badge-secondary:hover {
  background-color: var(--accent-secondary);
  color: white;
}

.badge-outline.badge-success {
  color: var(--accent-success);
  background-color: transparent;
}

.badge-outline.badge-success:hover {
  background-color: var(--accent-success);
  color: white;
}

.badge-outline.badge-warning {
  color: var(--accent-warning);
  background-color: transparent;
}

.badge-outline.badge-warning:hover {
  background-color: var(--accent-warning);
  color: white;
}

.badge-outline.badge-danger {
  color: var(--accent-danger);
  background-color: transparent;
}

.badge-outline.badge-danger:hover {
  background-color: var(--accent-danger);
  color: white;
}

/* 胶囊样式 */
.badge-pill {
  border-radius: 9999px;
}

/* 徽章大小 */
.badge-sm {
  padding: 1px 4px;
  font-size: 9px;
}

.badge-md {
  padding: 2px 6px;
  font-size: 10px;
}

.badge-lg {
  padding: 3px 8px;
  font-size: 11px;
}

/* 图标 */
.badge-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.badge-icon svg {
  width: 10px;
  height: 10px;
  color: currentColor;
}

.badge-sm .badge-icon svg {
  width: 8px;
  height: 8px;
}

.badge-lg .badge-icon svg {
  width: 12px;
  height: 12px;
}

/* 徽章内容 */
.badge-content {
  line-height: 1.2;
}
</style>
