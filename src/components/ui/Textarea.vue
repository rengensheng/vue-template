<template>
  <div class="textarea-wrapper">
    <textarea
      v-model="internalValue"
      :placeholder="placeholder"
      :rows="rows"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :maxlength="maxlength"
      @input="handleInput"
      @focus="focused = true"
      @blur="focused = false"
      class="textarea-field"
      ref="textareaRef"
    ></textarea>
    <div v-if="maxlength" class="textarea-counter">
      {{ internalValue.length }} / {{ maxlength }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from "vue";

interface Props {
  modelValue?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  maxlength?: number;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  placeholder: "",
  rows: 3,
  disabled: false,
  readonly: false,
  required: false,
});

const emit = defineEmits<Emits>();

const textareaRef = ref<HTMLTextAreaElement | null>(null);
const internalValue = ref(props.modelValue);
const focused = ref(false);

const handleInput = () => {
  emit("update:modelValue", internalValue.value);
};

watch(
  () => props.modelValue,
  (newValue) => {
    internalValue.value = newValue;
  }
);

// 自动调整高度
const autoResize = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = "auto";
    textareaRef.value.style.height = textareaRef.value.scrollHeight + "px";
  }
};
</script>

<style scoped>
.textarea-wrapper {
  position: relative;
  width: 100%;
  max-width: 100%;
}

.textarea-field {
  width: 100%;
  min-height: 80px;
  padding: 10px 12px;
  font-size: 14px;
  font-family: inherit;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-card);
  color: var(--text-primary);
  resize: vertical;
  transition: all var(--transition-fast);
  outline: none;
  line-height: 1.5;
}

.textarea-field::placeholder {
  color: var(--text-muted);
}

.textarea-field:focus {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
}

.textarea-field:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  resize: none;
}

.textarea-field:read-only {
  cursor: default;
}

.textarea-counter {
  position: absolute;
  right: 12px;
  bottom: 8px;
  font-size: 12px;
  color: var(--text-muted);
  font-family: monaco, consolas, "Liberation Mono", monospace;
}

/* 调整滚动条样式 */
.textarea-field::-webkit-scrollbar {
  width: 6px;
}

.textarea-field::-webkit-scrollbar-track {
  background-color: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.textarea-field::-webkit-scrollbar-thumb {
  background-color: var(--border-color);
  border-radius: var(--radius-sm);
}

.textarea-field::-webkit-scrollbar-thumb:hover {
  background-color: var(--border-hover);
}
</style>
