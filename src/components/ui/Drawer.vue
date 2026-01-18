<template>
  <div
    v-if="modelValue"
    class="drawer-overlay"
    @click.self="handleClose"
  >
    <div
      class="drawer-content"
      :class="[`drawer-content-${position}`, `drawer-content-${size}`]"
      @click.stop
    >
      <div class="drawer-header">
        <h3 class="drawer-title">{{ title }}</h3>
        <button
          v-if="closable"
          class="drawer-close"
          @click="handleClose"
          :title="closeText"
        >
          <X class="close-icon" />
        </button>
      </div>
      <div class="drawer-body">
        <slot />
      </div>
      <div v-if="footerSlot" class="drawer-footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { X } from "lucide-vue-next";

interface Props {
  modelValue: boolean;
  title?: string;
  position?: "left" | "right" | "top" | "bottom";
  size?: "sm" | "md" | "lg" | "full";
  closable?: boolean;
  closeText?: string;
}

interface Emits {
  (e: "update:modelValue", value: boolean): void;
  (e: "close"): void;
}

const props = withDefaults(defineProps<Props>(), {
  position: "right",
  size: "md",
  closable: true,
  closeText: "关闭",
});

const emit = defineEmits<Emits>();

const handleClose = () => {
  emit("update:modelValue", false);
  emit("close");
};

const footerSlot = false; // 简化实现，实际项目中可使用 useSlots
</script>

<style scoped>
.drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fade-in var(--transition-base) ease;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.drawer-content {
  position: fixed;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-lg);
  max-width: 100%;
  max-height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: slide-in var(--transition-base) ease;
}

/* 抽屉位置 */
.drawer-content-left {
  left: 0;
  top: 0;
  height: 100%;
  border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
}

.drawer-content-right {
  right: 0;
  top: 0;
  height: 100%;
  border-radius: var(--radius-lg) 0 0 var(--radius-lg);
}

.drawer-content-top {
  top: 0;
  left: 0;
  width: 100%;
  border-radius: 0 0 var(--radius-lg) var(--radius-lg);
}

.drawer-content-bottom {
  bottom: 0;
  left: 0;
  width: 100%;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

/* 抽屉大小 */
.drawer-content-left.drawer-content-sm,
.drawer-content-right.drawer-content-sm {
  width: 300px;
}

.drawer-content-left.drawer-content-md,
.drawer-content-right.drawer-content-md {
  width: 400px;
}

.drawer-content-left.drawer-content-lg,
.drawer-content-right.drawer-content-lg {
  width: 600px;
}

.drawer-content-top.drawer-content-sm,
.drawer-content-bottom.drawer-content-sm {
  height: 300px;
}

.drawer-content-top.drawer-content-md,
.drawer-content-bottom.drawer-content-md {
  height: 400px;
}

.drawer-content-top.drawer-content-lg,
.drawer-content-bottom.drawer-content-lg {
  height: 600px;
}

.drawer-content-full {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

/* 动画 */
.drawer-content-left {
  animation: slide-in-left var(--transition-base) ease;
}

.drawer-content-right {
  animation: slide-in-right var(--transition-base) ease;
}

.drawer-content-top {
  animation: slide-in-top var(--transition-base) ease;
}

.drawer-content-bottom {
  animation: slide-in-bottom var(--transition-base) ease;
}

@keyframes slide-in-left {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes slide-in-top {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes slide-in-bottom {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
}

.drawer-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

.drawer-close {
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
  border-radius: var(--radius-sm);
}

.drawer-close:hover {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.close-icon {
  width: 16px;
  height: 16px;
}

.drawer-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.drawer-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}
</style>
