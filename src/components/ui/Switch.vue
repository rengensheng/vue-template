<template>
  <label class="switch" :class="{ 'switch-checked': modelValue }">
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="handleChange"
      class="switch-input"
    />
    <span class="switch-slider">
      <span class="switch-knob"></span>
    </span>
    <span v-if="label" class="switch-label">{{ label }}</span>
  </label>
</template>

<script setup lang="ts">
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
.switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.switch:has(.switch-input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

.switch-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.switch-slider {
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 9999px;
  background-color: var(--border-color);
  transition: background-color var(--transition-fast);
}

.switch-checked .switch-slider {
  background-color: var(--accent-primary);
}

.switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: white;
  transition: transform var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.switch-checked .switch-knob {
  transform: translateX(20px);
}

.switch-label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}
</style>
