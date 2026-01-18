<template>
  <button
    :class="[
      'btn',
      `btn-${variant}`,
      `btn-${size}`,
      { 'btn-block': block, 'btn-disabled': disabled }
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <span v-if="icon && !loading" class="btn-icon">
      <component :is="icon" />
    </span>
    <span v-if="loading" class="btn-loading">
      <Loader2 class="animate-spin" />
    </span>
    <span v-if="label" class="btn-label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import { Loader2 } from "lucide-vue-next";

interface Props {
  label?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: any;
  loading?: boolean;
  disabled?: boolean;
  block?: boolean;
}

interface Emits {
  (e: "click"): void;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  loading: false,
  disabled: false,
  block: false,
});

const emit = defineEmits<Emits>();

const handleClick = () => {
  if (!props.disabled && !props.loading) {
    emit("click");
  }
};
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-card);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
  outline: none;
}

.btn:hover:not(.btn-disabled):not(.btn-loading) {
  border-color: var(--border-hover);
  background-color: var(--bg-hover);
}

.btn:focus:not(.btn-disabled):not(.btn-loading) {
  box-shadow: var(--shadow-glow);
}

.btn:disabled,
.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 按钮变体 */
.btn-primary {
  background-color: var(--accent-primary);
  border-color: var(--accent-primary);
  color: white;
}

.btn-primary:hover:not(.btn-disabled):not(.btn-loading) {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.btn-secondary {
  background-color: var(--accent-secondary);
  border-color: var(--accent-secondary);
  color: white;
}

.btn-secondary:hover:not(.btn-disabled):not(.btn-loading) {
  background-color: var(--accent-secondary);
  opacity: 0.9;
  border-color: var(--accent-secondary);
}

.btn-outline {
  background-color: transparent;
  border-color: var(--border-color);
  color: var(--text-primary);
}

.btn-outline:hover:not(.btn-disabled):not(.btn-loading) {
  background-color: var(--bg-hover);
  border-color: var(--border-hover);
}

.btn-ghost {
  background-color: transparent;
  border-color: transparent;
  color: var(--text-primary);
}

.btn-ghost:hover:not(.btn-disabled):not(.btn-loading) {
  background-color: var(--bg-hover);
}

.btn-danger {
  background-color: var(--accent-danger);
  border-color: var(--accent-danger);
  color: white;
}

.btn-danger:hover:not(.btn-disabled):not(.btn-loading) {
  background-color: var(--accent-danger);
  opacity: 0.9;
  border-color: var(--accent-danger);
}

/* 按钮大小 */
.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
  border-radius: var(--radius-sm);
}

.btn-md {
  padding: 8px 16px;
  font-size: 14px;
  border-radius: var(--radius-md);
}

.btn-lg {
  padding: 10px 20px;
  font-size: 16px;
  border-radius: var(--radius-lg);
}

/* 块级按钮 */
.btn-block {
  width: 100%;
  display: flex;
}

/* 加载状态 */
.btn-loading {
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-loading svg {
  width: 16px;
  height: 16px;
  color: currentColor;
}

/* 图标 */
.btn-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-icon svg {
  width: 16px;
  height: 16px;
  color: currentColor;
}

.btn-sm .btn-icon svg,
.btn-sm .btn-loading svg {
  width: 14px;
  height: 14px;
}

.btn-lg .btn-icon svg,
.btn-lg .btn-loading svg {
  width: 18px;
  height: 18px;
}

/* 标签 */
.btn-label {
  white-space: nowrap;
}
</style>
