<template>
  <div class="input-wrapper" :class="{ 'input-wrapper--focused': focused }">
    <span v-if="icon" class="input-icon">
      <component :is="icon" />
    </span>
    <input
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      @input="handleInput"
      @focus="focused = true"
      @blur="focused = false"
      class="input-field"
    />
    <span v-if="suffixIcon" class="input-suffix-icon">
      <component :is="suffixIcon" />
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

interface Props {
  modelValue?: string;
  type?: "text" | "password" | "email" | "number" | "search";
  placeholder?: string;
  icon?: any;
  suffixIcon?: any;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  type: "text",
  placeholder: "",
  disabled: false,
  readonly: false,
  required: false,
});

const emit = defineEmits<Emits>();

const focused = ref(false);

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
};

watch(
  () => props.modelValue,
  (newValue) => {
    if (!focused.value) {
      // 如果值变化但没有聚焦，可能是外部更新
    }
  }
);
</script>

<style scoped>
.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 100%;
  padding: 0 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-card);
  transition: all var(--transition-fast);
}

.input-wrapper:focus-within,
.input-wrapper--focused {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
}

.input-wrapper:has(.input-field:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 8px;
  color: var(--text-muted);
}

.input-icon svg {
  width: 16px;
  height: 16px;
}

.input-field {
  flex: 1;
  border: none;
  outline: none;
  padding: 10px 0;
  font-size: 14px;
  background-color: transparent;
  color: var(--text-primary);
  font-family: inherit;
}

.input-field::placeholder {
  color: var(--text-muted);
}

.input-field:disabled {
  cursor: not-allowed;
}

.input-field:read-only {
  cursor: default;
}

.input-suffix-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  color: var(--text-muted);
  cursor: pointer;
  transition: color var(--transition-fast);
}

.input-suffix-icon:hover {
  color: var(--text-primary);
}

.input-suffix-icon svg {
  width: 16px;
  height: 16px;
}
</style>
