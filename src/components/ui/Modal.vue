<template>
  <div
    v-if="modelValue"
    class="modal-overlay"
    @click.self="handleClose"
  >
    <div
      class="modal-content"
      :class="`modal-content-${size}`"
      @click.stop
    >
      <div class="modal-header">
        <h3 class="modal-title">{{ title }}</h3>
        <button
          v-if="closable"
          class="modal-close"
          @click="handleClose"
          :title="closeText"
        >
          <X class="close-icon" />
        </button>
      </div>
      <div class="modal-body">
        <slot />
      </div>
      <div v-if="footerSlot" class="modal-footer">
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
  size?: "sm" | "md" | "lg" | "xl" | "full";
  closable?: boolean;
  closeText?: string;
}

interface Emits {
  (e: "update:modelValue", value: boolean): void;
  (e: "close"): void;
}

const props = withDefaults(defineProps<Props>(), {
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
.modal-overlay {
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
  padding: 20px;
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

.modal-content {
  position: relative;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  max-width: 100%;
  width: fit-content;
  animation: slide-up var(--transition-base) ease;
}

@keyframes slide-up {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 模态框大小 */
.modal-content-sm {
  width: 400px;
  max-width: 100%;
}

.modal-content-md {
  width: 600px;
  max-width: 100%;
}

.modal-content-lg {
  width: 800px;
  max-width: 100%;
}

.modal-content-xl {
  width: 1000px;
  max-width: 100%;
}

.modal-content-full {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
}

.modal-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

.modal-close {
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

.modal-close:hover {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.close-icon {
  width: 16px;
  height: 16px;
}

.modal-body {
  padding: 20px;
  min-height: 100px;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}
</style>
