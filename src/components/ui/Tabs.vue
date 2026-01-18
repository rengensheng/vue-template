<template>
  <div class="tabs-wrapper" :class="{ 'tabs-wrapper--vertical': vertical }">
    <div class="tabs-header" :class="{ 'tabs-header--vertical': vertical }">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        class="tab-item"
        :class="{
          'tab-item--active': activeTabId === tab.id,
          'tab-item--disabled': tab.disabled,
          'tab-item--closable': tab.closable
        }"
        @click="handleTabClick(tab)"
      >
        <span v-if="tab.icon" class="tab-icon">
          <component :is="tab.icon" />
        </span>
        <span class="tab-label">{{ tab.label }}</span>
        <button
          v-if="tab.closable && !tab.disabled"
          class="tab-close"
          @click.stop="handleTabClose(tab)"
          :title="closeText"
        >
          <X class="tab-close-icon" />
        </button>
      </div>
      <div
        class="tab-indicator"
        :class="{ 'tab-indicator--vertical': vertical }"
        :style="indicatorStyle"
      ></div>
    </div>
    <div class="tabs-content" :class="{ 'tabs-content--vertical': vertical }">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        class="tab-panel"
        :class="{
          'tab-panel--active': activeTabId === tab.id,
          'tab-panel--disabled': tab.disabled
        }"
        :style="getPanelStyle(tab)"
      >
        <slot :name="tab.id" :tab="tab">
          {{ tab.content }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { X } from "lucide-vue-next";

interface Tab {
  id: string;
  label: string;
  icon?: any;
  content?: string;
  disabled?: boolean;
  closable?: boolean;
}

interface Props {
  tabs?: Tab[];
  activeTabId?: string;
  vertical?: boolean;
  closable?: boolean;
  closeText?: string;
  transition?: string;
  duration?: number;
}

interface Emits {
  (e: 'update:activeTabId', value: string): void;
  (e: 'tab-click', tab: Tab): void;
  (e: 'tab-close', tab: Tab): void;
}

const props = withDefaults(defineProps<Props>(), {
  tabs: () => [],
  vertical: false,
  closable: false,
  closeText: '关闭',
  transition: 'fade',
  duration: 300,
});

const emit = defineEmits<Emits>();

const activeTabId = ref(props.activeTabId || (props.tabs.length > 0 ? props.tabs[0].id : ''));
const indicatorStyle = ref({});

// 计算标签指示器样式
const calculateIndicatorStyle = () => {
  const activeTab = document.querySelector('.tab-item--active');
  if (!activeTab) return {};

  if (props.vertical) {
    return {
      top: `${activeTab.offsetTop}px`,
      height: `${activeTab.clientHeight}px`,
    };
  } else {
    return {
      left: `${activeTab.offsetLeft}px`,
      width: `${activeTab.clientWidth}px`,
    };
  }
};

// 计算面板样式
const getPanelStyle = (tab: Tab) => {
  if (activeTabId.value === tab.id) {
    return { display: 'block' };
  }
  return { display: 'none' };
};

// 处理标签点击
const handleTabClick = (tab: Tab) => {
  if (tab.disabled) return;
  activeTabId.value = tab.id;
  emit('update:activeTabId', tab.id);
  emit('tab-click', tab);
};

// 处理标签关闭
const handleTabClose = (tab: Tab) => {
  emit('tab-close', tab);
};

// 监听 activeTabId 变化更新指示器位置
watch(activeTabId, () => {
  // 使用 nextTick 确保 DOM 更新完成
  setTimeout(() => {
    indicatorStyle.value = calculateIndicatorStyle();
  }, 0);
});

// 组件挂载后计算初始指示器位置
const isMounted = ref(false);
setTimeout(() => {
  isMounted.value = true;
  indicatorStyle.value = calculateIndicatorStyle();
}, 0);
</script>

<style scoped>
.tabs-wrapper {
  width: 100%;
  min-height: 200px;
  background-color: var(--bg-primary);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.tabs-wrapper--vertical {
  display: flex;
}

.tabs-header {
  display: flex;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}

.tabs-header--vertical {
  flex-direction: column;
  border-bottom: none;
  border-right: 1px solid var(--border-color);
  width: 150px;
  flex-shrink: 0;
}

.tab-item {
  position: relative;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  background-color: var(--bg-secondary);
  user-select: none;
}

.tab-item:hover:not(.tab-item--active):not(.tab-item--disabled) {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.tab-item--active {
  color: var(--accent-primary);
  background-color: var(--bg-primary);
}

.tab-item--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tab-icon {
  display: flex;
  align-items: center;
  margin-right: 8px;
  width: 16px;
  height: 16px;
}

.tab-label {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tab-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-left: 8px;
  padding: 0;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.tab-close:hover {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.tab-close-icon {
  width: 14px;
  height: 14px;
}

.tab-indicator {
  position: absolute;
  background-color: var(--accent-primary);
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  transition: all var(--transition-base);
  z-index: 1;
}

.tab-indicator--vertical {
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  width: 3px;
}

.tabs-content {
  flex: 1;
  padding: 20px;
  background-color: var(--bg-primary);
  min-height: 200px;
}

.tabs-content--vertical {
  padding: 20px 20px 20px 0;
  margin-left: 20px;
  min-height: 200px;
}

.tab-panel {
  display: none;
  animation: fadeIn var(--transition-base);
}

.tab-panel--active {
  display: block;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
