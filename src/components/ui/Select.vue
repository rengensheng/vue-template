<template>
  <div class="select-wrapper">
    <button
      :class="[
        'select-trigger',
        { 'select-trigger--open': isOpen, 'select-trigger--disabled': disabled }
      ]"
      @click="toggleDropdown"
      :disabled="disabled"
      ref="triggerRef"
    >
      <span v-if="selectedOption" class="select-value">
        {{ selectedOption.label }}
      </span>
      <span v-else class="select-placeholder">
        {{ placeholder }}
      </span>
      <ChevronDown class="select-icon" :class="{ 'select-icon--open': isOpen }" />
    </button>
    <transition name="fade">
      <div
        v-if="isOpen"
        class="select-dropdown"
        ref="dropdownRef"
        @click.outside="closeDropdown"
      >
        <div
          v-for="(option, index) in options"
          :key="option.value"
          class="select-option"
          :class="{ 'select-option--selected': isOptionSelected(option), 'select-option--highlighted': highlightedIndex === index }"
          @click="selectOption(option)"
          @mouseenter="highlightedIndex = index"
          :tabindex="0"
          @keydown.enter="selectOption(option)"
          @keydown.space="selectOption(option)"
        >
          {{ option.label }}
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { ChevronDown } from "lucide-vue-next";

interface Option {
  value: string | number;
  label: string;
}

interface Props {
  modelValue?: string | number;
  options?: Option[];
  placeholder?: string;
  disabled?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: string | number): void;
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  placeholder: "请选择...",
  disabled: false,
});

const emit = defineEmits<Emits>();

const triggerRef = ref<HTMLElement | null>(null);
const dropdownRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);
const highlightedIndex = ref(-1);

const selectedOption = computed(() => {
  return props.options.find(option => option.value === props.modelValue);
});

const isOptionSelected = (option: Option) => {
  return option.value === props.modelValue;
};

const toggleDropdown = () => {
  if (props.disabled) return;
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    highlightedIndex.value = props.options.findIndex(option => option.value === props.modelValue);
  }
};

const closeDropdown = () => {
  isOpen.value = false;
  highlightedIndex.value = -1;
};

const selectOption = (option: Option) => {
  emit("update:modelValue", option.value);
  closeDropdown();
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (!isOpen.value) return;

  switch (event.key) {
    case "Escape":
      closeDropdown();
      break;
    case "ArrowDown":
      event.preventDefault();
      highlightedIndex.value = (highlightedIndex.value + 1) % props.options.length;
      scrollToHighlighted();
      break;
    case "ArrowUp":
      event.preventDefault();
      highlightedIndex.value = highlightedIndex.value <= 0 ? props.options.length - 1 : highlightedIndex.value - 1;
      scrollToHighlighted();
      break;
    case "Enter":
    case " ":
      event.preventDefault();
      if (highlightedIndex.value >= 0 && highlightedIndex.value < props.options.length) {
        selectOption(props.options[highlightedIndex.value]);
      }
      break;
  }
};

const scrollToHighlighted = () => {
  const options = dropdownRef.value?.querySelectorAll(".select-option");
  if (options && options[highlightedIndex.value]) {
    options[highlightedIndex.value].scrollIntoView({ block: "nearest" });
  }
};

onMounted(() => {
  document.addEventListener("keydown", handleKeyDown);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleKeyDown);
});
</script>

<style scoped>
.select-wrapper {
  position: relative;
  width: 100%;
  max-width: 300px;
}

.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-card);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
  outline: none;
  text-align: left;
}

.select-trigger:hover:not(.select-trigger--disabled) {
  border-color: var(--border-hover);
  background-color: var(--bg-hover);
}

.select-trigger:focus:not(.select-trigger--disabled) {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
}

.select-trigger--open {
  border-color: var(--accent-primary);
  background-color: var(--bg-hover);
}

.select-trigger--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.select-value {
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.select-placeholder {
  color: var(--text-muted);
}

.select-icon {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
  transition: transform var(--transition-fast);
  flex-shrink: 0;
}

.select-icon--open {
  transform: rotate(180deg);
}

.select-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: 100%;
  max-height: 300px;
  overflow-y: auto;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  animation: fadeInUp var(--transition-base) ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.select-option {
  padding: 10px 12px;
  font-size: 14px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.select-option:hover {
  background-color: var(--bg-hover);
}

.select-option--selected {
  color: var(--accent-primary);
  background-color: rgba(26, 115, 232, 0.1);
}

.select-option--highlighted {
  background-color: var(--bg-hover);
}

.select-option:focus {
  outline: none;
  background-color: var(--bg-hover);
}

/* 滚动条样式 */
.select-dropdown::-webkit-scrollbar {
  width: 6px;
}

.select-dropdown::-webkit-scrollbar-track {
  background-color: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.select-dropdown::-webkit-scrollbar-thumb {
  background-color: var(--border-color);
  border-radius: var(--radius-sm);
}

.select-dropdown::-webkit-scrollbar-thumb:hover {
  background-color: var(--border-hover);
}
</style>
