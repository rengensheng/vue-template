<template>
  <div class="slider-wrapper">
    <div v-if="label" class="slider-label">
      {{ label }}
      <span v-if="showValue" class="slider-value">{{ formattedValue }}</span>
    </div>
    <div class="slider-container">
      <input
        type="range"
        :value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        @input="handleInput"
        @change="handleChange"
        class="slider"
      />
    </div>
    <div v-if="showValue && !label" class="slider-value-right">{{ formattedValue }}</div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: number;
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showValue?: boolean;
  format?: (value: number) => string;
}

interface Emits {
  (e: "update:modelValue", value: number): void;
  (e: "change", value: number): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showValue: true,
});

const emit = defineEmits<Emits>();

import { computed } from "vue";

const formattedValue = computed(() => {
  if (props.format) {
    return props.format(props.modelValue);
  }
  return props.modelValue;
});

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", parseFloat(target.value));
};

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("change", parseFloat(target.value));
};
</script>

<style scoped>
.slider-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 100%;
}

.slider-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.slider-value {
  font-size: 12px;
  color: var(--text-secondary);
  font-family: monaco, consolas, "Liberation Mono", monospace;
}

.slider-container {
  position: relative;
  width: 100%;
  height: 6px;
  background-color: var(--bg-secondary);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.slider {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  outline: none;
  margin: 0;
  padding: 0;
  cursor: pointer;
}

/* Chrome/Safari/Opera */
.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: var(--accent-primary);
  border: 2px solid var(--bg-card);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: all var(--transition-fast);
  margin-top: -6px;
}

.slider::-webkit-slider-thumb:hover {
  background-color: var(--accent-primary-hover);
  transform: scale(1.1);
}

.slider::-webkit-slider-thumb:active {
  transform: scale(1.2);
}

/* Firefox */
.slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: var(--accent-primary);
  border: 2px solid var(--bg-card);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.slider::-moz-range-thumb:hover {
  background-color: var(--accent-primary-hover);
  transform: scale(1.1);
}

.slider::-moz-range-thumb:active {
  transform: scale(1.2);
}

/* Firefox 轨道样式 */
.slider::-moz-range-track {
  width: 100%;
  height: 6px;
  background-color: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

/* 已填充部分 */
.slider::-moz-range-progress {
  height: 6px;
  background-color: var(--accent-primary);
  border-radius: var(--radius-sm);
}

/* 禁用状态 */
.slider:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.slider:disabled::-webkit-slider-thumb,
.slider:disabled::-moz-range-thumb {
  cursor: not-allowed;
  opacity: 0.5;
}

.slider-value-right {
  align-self: flex-end;
  font-size: 12px;
  color: var(--text-secondary);
  font-family: monaco, consolas, "Liberation Mono", monospace;
}
</style>
