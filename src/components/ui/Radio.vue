<template>
  <label class="radio" :class="{ 'radio--disabled': disabled }">
    <input
      type="radio"
      :checked="modelValue === value"
      :disabled="disabled"
      @change="handleChange"
      class="radio-input"
    />
    <span class="radio-circle">
      <span v-if="modelValue === value" class="radio-dot"></span>
    </span>
    <span v-if="label" class="radio-label">{{ label }}</span>
  </label>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string | number;
  value?: string | number;
  label?: string;
  disabled?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: string | number): void;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
});

const emit = defineEmits<Emits>();

const handleChange = () => {
  emit("update:modelValue", props.value);
};
</script>

<style scoped>
.radio {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.radio--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.radio-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.radio-circle {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 2px solid var(--border-color);
  border-radius: 50%;
  background-color: var(--bg-card);
  transition: all var(--transition-fast);
}

.radio:hover .radio-circle:not(.radio--disabled) {
  border-color: var(--border-hover);
}

.radio-input:checked + .radio-circle {
  border-color: var(--accent-primary);
}

.radio-input:focus + .radio-circle {
  box-shadow: var(--shadow-glow);
}

.radio-dot {
  width: 8px;
  height: 8px;
  background-color: var(--accent-primary);
  border-radius: 50%;
  animation: dotScale var(--transition-base) ease;
}

@keyframes dotScale {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.radio-label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}
</style>
