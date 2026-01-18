<template>
  <label class="checkbox" :class="{ 'checkbox--disabled': disabled }">
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="handleChange"
      class="checkbox-input"
    />
    <span class="checkbox-box">
      <Check v-if="modelValue" class="checkbox-check" />
    </span>
    <span v-if="label" class="checkbox-label">{{ label }}</span>
  </label>
</template>

<script setup lang="ts">
import { Check } from "lucide-vue-next";

interface Props {
  modelValue?: boolean;
  label?: string;
  disabled?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: boolean): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
});

const emit = defineEmits<Emits>();

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.checked);
};
</script>

<style scoped>
.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.checkbox--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  background-color: var(--bg-card);
  transition: all var(--transition-fast);
}

.checkbox:hover .checkbox-box:not(.checkbox--disabled) {
  border-color: var(--border-hover);
}

.checkbox-input:checked + .checkbox-box {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
}

.checkbox-input:focus + .checkbox-box {
  box-shadow: var(--shadow-glow);
}

.checkbox-check {
  width: 12px;
  height: 12px;
  color: white;
  animation: checkScale var(--transition-base) ease;
}

@keyframes checkScale {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.checkbox-label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}
</style>
