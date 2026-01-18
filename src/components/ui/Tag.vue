<template>
  <span
    class="tag"
    :class="[
      `tag-${variant}`,
      `tag-${size}`,
      { 'tag-outline': outline, 'tag-rounded': rounded }
    ]"
  >
    <span v-if="icon" class="tag-icon">
      <component :is="icon" />
    </span>
    <span class="tag-label">{{ label }}</span>
    <button
      v-if="closable"
      class="tag-close"
      @click="handleClose"
      :title="closeText"
    >
      <X class="close-icon" />
    </button>
  </span>
</template>

<script setup lang="ts">
import { X } from "lucide-vue-next";

interface Props {
  label: string;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: any;
  outline?: boolean;
  rounded?: boolean;
  closable?: boolean;
  closeText?: string;
}

interface Emits {
  (e: "close"): void;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  outline: false,
  rounded: false,
  closable: false,
  closeText: "关闭",
});

const emit = defineEmits<Emits>();

const handleClose = () => {
  emit("close");
};
</script>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background-color: var(--bg-card);
  color: var(--text-primary);
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.tag:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-hover);
}

/* 标签变体 */
.tag-primary {
  background-color: var(--accent-primary);
  border-color: var(--accent-primary);
  color: white;
}

.tag-primary:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.tag-secondary {
  background-color: var(--accent-secondary);
  border-color: var(--accent-secondary);
  color: white;
}

.tag-secondary:hover {
  background-color: var(--accent-secondary);
  opacity: 0.9;
  border-color: var(--accent-secondary);
}

.tag-success {
  background-color: var(--accent-success);
  border-color: var(--accent-success);
  color: white;
}

.tag-success:hover {
  background-color: var(--accent-success);
  opacity: 0.9;
  border-color: var(--accent-success);
}

.tag-warning {
  background-color: var(--accent-warning);
  border-color: var(--accent-warning);
  color: white;
}

.tag-warning:hover {
  background-color: var(--accent-warning);
  opacity: 0.9;
  border-color: var(--accent-warning);
}

.tag-danger {
  background-color: var(--accent-danger);
  border-color: var(--accent-danger);
  color: white;
}

.tag-danger:hover {
  background-color: var(--accent-danger);
  opacity: 0.9;
  border-color: var(--accent-danger);
}

/* 轮廓样式 */
.tag-outline {
  background-color: transparent;
}

.tag-outline.tag-primary {
  color: var(--accent-primary);
  background-color: transparent;
}

.tag-outline.tag-primary:hover {
  background-color: var(--accent-primary);
  color: white;
}

.tag-outline.tag-secondary {
  color: var(--accent-secondary);
  background-color: transparent;
}

.tag-outline.tag-secondary:hover {
  background-color: var(--accent-secondary);
  color: white;
}

.tag-outline.tag-success {
  color: var(--accent-success);
  background-color: transparent;
}

.tag-outline.tag-success:hover {
  background-color: var(--accent-success);
  color: white;
}

.tag-outline.tag-warning {
  color: var(--accent-warning);
  background-color: transparent;
}

.tag-outline.tag-warning:hover {
  background-color: var(--accent-warning);
  color: white;
}

.tag-outline.tag-danger {
  color: var(--accent-danger);
  background-color: transparent;
}

.tag-outline.tag-danger:hover {
  background-color: var(--accent-danger);
  color: white;
}

/* 圆角样式 */
.tag-rounded {
  border-radius: 9999px;
}

/* 标签大小 */
.tag-sm {
  padding: 2px 6px;
  font-size: 11px;
}

.tag-md {
  padding: 4px 8px;
  font-size: 12px;
}

.tag-lg {
  padding: 6px 10px;
  font-size: 14px;
}

/* 图标 */
.tag-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.tag-icon svg {
  width: 12px;
  height: 12px;
  color: currentColor;
}

.tag-sm .tag-icon svg {
  width: 10px;
  height: 10px;
}

.tag-lg .tag-icon svg {
  width: 14px;
  height: 14px;
}

/* 标签文本 */
.tag-label {
  line-height: 1.2;
}

/* 关闭按钮 */
.tag-close {
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  color: currentColor;
  opacity: 0.7;
  transition: opacity var(--transition-fast);
}

.tag-close:hover {
  opacity: 1;
}

.close-icon {
  width: 12px;
  height: 12px;
}

.tag-sm .close-icon {
  width: 10px;
  height: 10px;
}

.tag-lg .close-icon {
  width: 14px;
  height: 14px;
}
</style>
