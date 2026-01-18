<template>
  <nav class="menu" :class="{ 'menu--vertical': vertical }">
    <ul class="menu-list">
      <li
        v-for="item in items"
        :key="item.id"
        class="menu-item"
        :class="{
          'menu-item--active': isActive(item),
          'menu-item--disabled': item.disabled,
          'menu-item--has-children': item.children && item.children.length > 0
        }"
        @click="handleItemClick(item)"
        @mouseenter="openSubmenu(item)"
        @mouseleave="closeSubmenu(item)"
      >
        <a
          v-if="!item.children || item.children.length === 0"
          :href="item.href || '#'"
          :class="['menu-link']"
          :target="item.target"
          :rel="item.target === '_blank' ? 'noopener noreferrer' : undefined"
        >
          <span v-if="item.icon" class="menu-icon">
            <component :is="item.icon" />
          </span>
          <span class="menu-label">{{ item.label }}</span>
        </a>

        <div
          v-else
          class="menu-link menu-link--parent"
          :class="{ 'menu-link--parent-open': isSubmenuOpen(item) }"
        >
          <span v-if="item.icon" class="menu-icon">
            <component :is="item.icon" />
          </span>
          <span class="menu-label">{{ item.label }}</span>
          <ChevronRight class="menu-chevron" :class="{ 'menu-chevron--down': isSubmenuOpen(item) }" />
        </div>

        <!-- 子菜单 -->
        <transition name="submenu-fade">
          <ul
            v-if="item.children && item.children.length > 0 && isSubmenuOpen(item)"
            class="submenu"
            :class="{ 'submenu--vertical': vertical }"
            @mouseenter="keepSubmenuOpen(item)"
            @mouseleave="closeSubmenu(item, 300)"
          >
            <li
              v-for="child in item.children"
              :key="child.id"
              class="submenu-item"
              :class="{
                'submenu-item--active': isActive(child),
                'submenu-item--disabled': child.disabled
              }"
              @click="handleItemClick(child)"
            >
              <a
                :href="child.href || '#'"
                class="submenu-link"
                :target="child.target"
                :rel="child.target === '_blank' ? 'noopener noreferrer' : undefined"
              >
                <span v-if="child.icon" class="menu-icon">
                  <component :is="child.icon" />
                </span>
                <span class="menu-label">{{ child.label }}</span>
                <span v-if="child.badge" class="menu-badge" :class="`menu-badge--${child.badge.type}`">
                  {{ child.badge.content }}
                </span>
              </a>
            </li>
          </ul>
        </transition>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from "vue";
import { ChevronRight } from "lucide-vue-next";

interface MenuItem {
  id: string;
  label: string;
  href?: string;
  target?: string;
  icon?: any;
  disabled?: boolean;
  badge?: {
    content: string;
    type?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  };
  children?: MenuItem[];
}

interface Props {
  items?: MenuItem[];
  activeId?: string;
  vertical?: boolean;
  theme?: 'light' | 'dark';
}

interface Emits {
  (e: 'update:activeId', value: string): void;
  (e: 'item-click', item: MenuItem): void;
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  vertical: false,
  theme: 'dark',
});

const emit = defineEmits<Emits>();

const activeId = ref(props.activeId || '');
const openSubmenuIds = ref<string[]>([]);
const submenuTimers = ref<Record<string, NodeJS.Timeout>>({});

// 计算是否为激活状态
const isActive = (item: MenuItem) => {
  return activeId.value === item.id;
};

// 计算子菜单是否打开
const isSubmenuOpen = (item: MenuItem) => {
  return openSubmenuIds.value.includes(item.id);
};

// 处理菜单点击
const handleItemClick = (item: MenuItem) => {
  if (item.disabled) return;

  activeId.value = item.id;
  emit('update:activeId', item.id);
  emit('item-click', item);

  // 如果有子菜单，切换打开/关闭
  if (item.children && item.children.length > 0) {
    const index = openSubmenuIds.value.indexOf(item.id);
    if (index > -1) {
      openSubmenuIds.value.splice(index, 1);
    } else {
      openSubmenuIds.value.push(item.id);
    }
  }
};

// 打开子菜单
const openSubmenu = (item: MenuItem) => {
  if (!item.children || item.children.length === 0 || item.disabled) return;

  // 清除之前的定时器
  if (submenuTimers.value[item.id]) {
    clearTimeout(submenuTimers.value[item.id]);
    delete submenuTimers.value[item.id];
  }

  openSubmenuIds.value.push(item.id);
};

// 关闭子菜单
const closeSubmenu = (item: MenuItem, delay: number = 0) => {
  if (!item.children || item.children.length === 0) return;

  if (delay > 0) {
    submenuTimers.value[item.id] = setTimeout(() => {
      const index = openSubmenuIds.value.indexOf(item.id);
      if (index > -1) {
        openSubmenuIds.value.splice(index, 1);
      }
      delete submenuTimers.value[item.id];
    }, delay);
  } else {
    const index = openSubmenuIds.value.indexOf(item.id);
    if (index > -1) {
      openSubmenuIds.value.splice(index, 1);
    }
  }
};

// 保持子菜单打开
const keepSubmenuOpen = (item: MenuItem) => {
  if (!item.children || item.children.length === 0) return;

  if (submenuTimers.value[item.id]) {
    clearTimeout(submenuTimers.value[item.id]);
    delete submenuTimers.value[item.id];
  }
};

// 监听 activeId 变化
const activeIdComputed = computed(() => {
  return activeId.value;
});

// 清理定时器
onBeforeUnmount(() => {
  Object.values(submenuTimers.value).forEach(timer => clearTimeout(timer));
});
</script>

<style scoped>
.menu {
  display: inline-block;
  background-color: var(--bg-primary);
}

.menu--vertical {
  width: 200px;
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.menu-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.menu--vertical .menu-list {
  flex-direction: column;
}

.menu-item {
  position: relative;
  display: flex;
  flex-direction: column;
}

.menu-link {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.menu-link:hover {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.menu-link--parent {
  justify-content: space-between;
}

.menu-link--parent-open {
  background-color: var(--bg-hover);
  color: var(--text-primary);
}

.menu-item--active .menu-link {
  color: var(--accent-primary);
  background-color: rgba(26, 115, 232, 0.1);
}

.menu-item--disabled .menu-link {
  opacity: 0.5;
  cursor: not-allowed;
}

.menu-icon {
  display: flex;
  align-items: center;
  margin-right: 10px;
  width: 16px;
  height: 16px;
}

.menu-label {
  flex: 1;
}

.menu-chevron {
  width: 14px;
  height: 14px;
  transition: transform var(--transition-fast);
}

.menu-chevron--down {
  transform: rotate(90deg);
}

.menu-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  margin-left: 8px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 10px;
  background-color: var(--accent-primary);
  color: white;
}

.menu-badge--primary {
  background-color: var(--accent-primary);
}

.menu-badge--secondary {
  background-color: var(--accent-secondary);
}

.menu-badge--success {
  background-color: var(--accent-success);
}

.menu-badge--warning {
  background-color: var(--accent-warning);
}

.menu-badge--danger {
  background-color: var(--accent-danger);
}

/* 子菜单 */
.submenu {
  list-style: none;
  margin: 0;
  padding: 0;
  background-color: var(--bg-secondary);
  border-left: 1px solid var(--border-color);
  position: absolute;
  left: 100%;
  top: 0;
  min-width: 160px;
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
}

.menu--vertical .submenu {
  position: static;
  border-left: none;
  border-top: 1px solid var(--border-color);
  border-radius: 0;
  box-shadow: none;
  background-color: var(--bg-tertiary);
}

.submenu-item {
  display: flex;
}

.submenu-link {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 8px 16px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.submenu-link:hover {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.submenu-item--active .submenu-link {
  color: var(--accent-primary);
  background-color: rgba(26, 115, 232, 0.1);
}

.submenu-item--disabled .submenu-link {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 动画 */
.submenu-fade-enter-active,
.submenu-fade-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}

.submenu-fade-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.submenu-fade-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
