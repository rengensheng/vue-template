# Neon UI 组件库

一个精致、紧凑、具有科技感的 Vue 3 UI 组件库，采用纯 CSS 实现，支持亮色/暗色主题切换，提供丰富的表单和布局组件。

## 技术特性

- 🎨 **纯 CSS 实现** - 不依赖任何 CSS 框架，完全自定义实现
- 🎭 **主题系统** - 支持亮色/暗色主题切换，平滑过渡动画
- 📱 **响应式设计** - 适配不同屏幕尺寸
- 🔧 **TypeScript** - 完善的类型定义
- 📦 **模块化** - 组件独立封装，按需引入
- ✨ **科技感设计** - 蓝色主调，平滑阴影，发光效果

## 安装依赖

```bash
pnpm install
```

## 开发模式

```bash
pnpm run dev
```

## 构建

```bash
pnpm run build
```

## 核心组件

### 1. Button 按钮

#### 使用示例

```vue
<template>
  <Button label="主要按钮" variant="primary" @click="handleClick" />
  <Button label="次要按钮" variant="secondary" :icon="IconComponent" />
  <Button label="加载中" loading />
</template>

<script setup lang="ts">
import { Button } from './components/ui'
import { Search } from 'lucide-vue-next'
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | string | - | 按钮文本 |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | primary | 按钮变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | md | 按钮尺寸 |
| `icon` | Component | - | 左侧图标 |
| `loading` | boolean | false | 加载状态 |
| `disabled` | boolean | false | 禁用状态 |
| `block` | boolean | false | 块级按钮 |

### 2. Input 输入框

#### 使用示例

```vue
<template>
  <Input
    v-model="value"
    placeholder="请输入内容"
    :icon="Search"
    @update:modelValue="handleInput"
  />
</template>

<script setup lang="ts">
import { Input } from './components/ui'
import { Search } from 'lucide-vue-next'
import { ref } from 'vue'

const value = ref('')
const handleInput = (val: string) => {
  console.log('输入内容:', val)
}
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | string | - | 输入值 |
| `placeholder` | string | - | 占位文本 |
| `type` | `'text' \| 'password' \| 'email' \| 'number'` | text | 输入类型 |
| `icon` | Component | - | 左侧图标 |
| `suffixIcon` | Component | - | 右侧图标 |
| `disabled` | boolean | false | 禁用状态 |
| `readonly` | boolean | false | 只读状态 |
| `required` | boolean | false | 必填状态 |

### 3. Card 卡片

#### 使用示例

```vue
<template>
  <Card title="示例卡片" hoverable>
    <p>这是一个卡片组件的示例内容</p>
    <template #footer>
      <Button label="详情" size="sm" />
    </template>
  </Card>
</template>

<script setup lang="ts">
import { Card, Button } from './components/ui'
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 卡片标题 |
| `hoverable` | boolean | false | 悬停效果 |
| `shadow` | boolean | true | 阴影效果 |

### 4. Switch 开关

#### 使用示例

```vue
<template>
  <Switch v-model="enabled" label="启用功能" />
</template>

<script setup lang="ts">
import { Switch } from './components/ui'
import { ref } from 'vue'

const enabled = ref(false)
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | boolean | false | 开关状态 |
| `label` | string | - | 标签文本 |
| `disabled` | boolean | false | 禁用状态 |

### 5. Loader 加载器

#### 使用示例

```vue
<template>
  <Loader size="lg" label="加载中..." />
</template>

<script setup lang="ts">
import { Loader } from './components/ui'
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `size` | `'sm' \| 'md' \| 'lg'` | md | 加载器大小 |
| `label` | string | - | 标签文本 |

### 6. Tag 标签

#### 使用示例

```vue
<template>
  <Tag label="主要标签" variant="primary" />
  <Tag label="可关闭标签" variant="success" closable @close="handleClose" />
  <Tag label="带图标" variant="warning" :icon="AlertCircle" />
</template>

<script setup lang="ts">
import { Tag } from './components/ui'
import { AlertCircle } from 'lucide-vue-next'

const handleClose = () => {
  console.log('标签已关闭')
}
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | string | - | 标签文本 |
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | primary | 标签变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | md | 标签大小 |
| `icon` | Component | - | 左侧图标 |
| `outline` | boolean | false | 轮廓样式 |
| `rounded` | boolean | false | 圆角样式 |
| `closable` | boolean | false | 可关闭 |
| `closeText` | string | '关闭' | 关闭按钮文字 |

### 7. Badge 徽章

#### 使用示例

```vue
<template>
  <Badge content="新" variant="primary" />
  <Badge content="热门" variant="secondary" pill />
</template>

<script setup lang="ts">
import { Badge } from './components/ui'
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `content` | string | - | 徽章内容 |
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | primary | 徽章变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | md | 徽章大小 |
| `icon` | Component | - | 左侧图标 |
| `outline` | boolean | false | 轮廓样式 |
| `pill` | boolean | false | 胶囊样式 |

### 8. ProgressBar 进度条

#### 使用示例

```vue
<template>
  <ProgressBar :progress="65" label="任务进度" striped animated />
</template>

<script setup lang="ts">
import { ProgressBar } from './components/ui'
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `progress` | number | 0 | 进度值 |
| `label` | string | - | 标签文本 |
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | primary | 进度条颜色 |
| `striped` | boolean | false | 条纹效果 |
| `animated` | boolean | false | 动画效果 |
| `showPercentage` | boolean | true | 显示百分比 |
| `height` | string | '6px' | 进度条高度 |

### 9. Divider 分割线

#### 使用示例

```vue
<template>
  <div>
    <p>分割线上方内容</p>
    <Divider content="分割线" />
    <p>分割线下方内容</p>
  </div>
</template>

<script setup lang="ts">
import { Divider } from './components/ui'
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `content` | string | - | 分割线文字 |
| `vertical` | boolean | false | 垂直分割线 |

### 10. Modal 模态框

#### 使用示例

```vue
<template>
  <Button label="打开模态框" @click="showModal = true" />

  <Modal v-model="showModal" title="示例模态框" size="md">
    <p>这是模态框的内容</p>
    <template #footer>
      <Button label="取消" variant="outline" @click="showModal = false" />
      <Button label="确认" variant="primary" @click="handleConfirm" />
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { Modal, Button } from './components/ui'
import { ref } from 'vue'

const showModal = ref(false)
const handleConfirm = () => {
  console.log('确认操作')
  showModal.value = false
}
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | boolean | false | 显示状态 |
| `title` | string | - | 标题文本 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | md | 模态框大小 |
| `closable` | boolean | true | 可关闭 |
| `closeText` | string | '关闭' | 关闭按钮文字 |

### 11. Drawer 抽屉

#### 使用示例

```vue
<template>
  <Button label="打开抽屉" @click="showDrawer = true" />

  <Drawer v-model="showDrawer" title="示例抽屉" position="right" size="md">
    <p>这是抽屉的内容</p>
    <template #footer>
      <Button label="关闭" variant="primary" @click="showDrawer = false" />
    </template>
  </Drawer>
</template>

<script setup lang="ts">
import { Drawer, Button } from './components/ui'
import { ref } from 'vue'

const showDrawer = ref(false)
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | boolean | false | 显示状态 |
| `title` | string | - | 标题文本 |
| `position` | `'left' \| 'right' \| 'top' \| 'bottom'` | right | 抽屉位置 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | md | 抽屉大小 |
| `closable` | boolean | true | 可关闭 |
| `closeText` | string | '关闭' | 关闭按钮文字 |

### 12. Select 下拉选择

#### 使用示例

```vue
<template>
  <Select
    v-model="selectedValue"
    :options="options"
    placeholder="请选择..."
  />
</template>

<script setup lang="ts">
import { Select } from './components/ui'
import { ref } from 'vue'

const selectedValue = ref('')
const options = [
  { value: 'option1', label: '选项 1' },
  { value: 'option2', label: '选项 2' },
  { value: 'option3', label: '选项 3' },
]
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | string | - | 选中值 |
| `options` | Array | [] | 选项列表 |
| `placeholder` | string | '请选择...' | 占位文本 |
| `disabled` | boolean | false | 禁用状态 |

### 13. Checkbox 复选框

#### 使用示例

```vue
<template>
  <Checkbox v-model="checked" label="同意条款" />
</template>

<script setup lang="ts">
import { Checkbox } from './components/ui'
import { ref } from 'vue'

const checked = ref(false)
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | boolean | false | 选中状态 |
| `label` | string | - | 标签文本 |
| `disabled` | boolean | false | 禁用状态 |

### 14. Radio 单选框

#### 使用示例

```vue
<template>
  <div>
    <Radio v-model="selected" value="option1" label="选项 1" />
    <Radio v-model="selected" value="option2" label="选项 2" />
    <Radio v-model="selected" value="option3" label="选项 3" />
  </div>
</template>

<script setup lang="ts">
import { Radio } from './components/ui'
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | string | - | 选中值 |
| `value` | string | - | 选项值 |
| `label` | string | - | 标签文本 |
| `disabled` | boolean | false | 禁用状态 |

### 15. Textarea 文本域

#### 使用示例

```vue
<template>
  <Textarea
    v-model="content"
    placeholder="请输入内容..."
    :rows="4"
    :maxlength="200"
  />
</template>

<script setup lang="ts">
import { Textarea } from './components/ui'
import { ref } from 'vue'

const content = ref('')
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | string | - | 输入内容 |
| `placeholder` | string | - | 占位文本 |
| `rows` | number | 3 | 行数 |
| `disabled` | boolean | false | 禁用状态 |
| `readonly` | boolean | false | 只读状态 |
| `required` | boolean | false | 必填状态 |
| `maxlength` | number | - | 最大字符数 |

### 16. DatePicker 日期选择

#### 使用示例

```vue
<template>
  <DatePicker v-model="selectedDate" placeholder="选择日期" />
</template>

<script setup lang="ts">
import { DatePicker } from './components/ui'
import { ref } from 'vue'

const selectedDate = ref<Date | null>(new Date())
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | Date \| null | null | 选中日期 |
| `placeholder` | string | '选择日期' | 占位文本 |
| `disabled` | boolean | false | 禁用状态 |
| `minDate` | Date | - | 最小可选日期 |
| `maxDate` | Date | - | 最大可选日期 |

### 17. Slider 滑块

#### 使用示例

```vue
<template>
  <Slider
    v-model="volume"
    label="音量"
    :min="0"
    :max="100"
    :step="5"
    :format="(value) => `${value}%`"
  />
</template>

<script setup lang="ts">
import { Slider } from './components/ui'
import { ref } from 'vue'

const volume = ref(50)
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | number | 0 | 滑块值 |
| `label` | string | - | 标签文本 |
| `min` | number | 0 | 最小值 |
| `max` | number | 100 | 最大值 |
| `step` | number | 1 | 步长 |
| `disabled` | boolean | false | 禁用状态 |
| `showValue` | boolean | true | 显示值 |
| `format` | (value: number) => string | - | 值格式化函数 |

### 18. Menu 菜单

#### 使用示例

```vue
<template>
  <Menu
    :items="menuItems"
    :activeId="activeMenuId"
    vertical
    @update:activeId="handleMenuChange"
  />
</template>

<script setup lang="ts">
import { Menu } from './components/ui'
import { ref } from 'vue'
import { Home, Users, Settings, Dashboard } from 'lucide-vue-next'

const activeMenuId = ref('home')
const menuItems = [
  {
    id: 'home',
    label: '首页',
    icon: Home,
    href: '/home',
  },
  {
    id: 'dashboard',
    label: '仪表板',
    icon: Dashboard,
    href: '/dashboard',
    badge: { content: 'new', type: 'primary' },
  },
  {
    id: 'users',
    label: '用户管理',
    icon: Users,
    children: [
      { id: 'users-list', label: '用户列表', href: '/users' },
      { id: 'users-add', label: '添加用户', href: '/users/add' },
    ],
  },
  {
    id: 'settings',
    label: '系统设置',
    icon: Settings,
    href: '/settings',
  },
]

const handleMenuChange = (id: string) => {
  activeMenuId.value = id
  console.log('选中菜单:', id)
}
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `items` | Array | [] | 菜单项列表 |
| `activeId` | string | - | 激活菜单 ID |
| `vertical` | boolean | false | 垂直菜单 |
| `theme` | `'light' \| 'dark'` | dark | 主题颜色 |

#### MenuItem 类型

```typescript
interface MenuItem {
  id: string;
  label: string;
  href?: string;
  target?: string;
  icon?: Component;
  disabled?: boolean;
  badge?: {
    content: string;
    type?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  };
  children?: MenuItem[];
}
```

### 19. Tabs 标签页

#### 使用示例

```vue
<template>
  <Tabs
    :tabs="tabs"
    :activeTabId="activeTab"
    @update:activeTabId="handleTabChange"
  >
    <template #home="{ tab }">
      <h3>{{ tab.label }}</h3>
      <p>这是首页内容</p>
    </template>
    <template #profile="{ tab }">
      <h3>{{ tab.label }}</h3>
      <p>这是个人资料页面</p>
    </template>
    <template #settings="{ tab }">
      <h3>{{ tab.label }}</h3>
      <p>这是设置页面</p>
    </template>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs } from './components/ui'
import { ref } from 'vue'
import { Home, User, Settings } from 'lucide-vue-next'

const activeTab = ref('home')
const tabs = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'profile', label: '个人资料', icon: User },
  { id: 'settings', label: '设置', icon: Settings },
]

const handleTabChange = (tabId: string) => {
  activeTab.value = tabId
  console.log('选中标签页:', tabId)
}
</script>
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `tabs` | Array | [] | 标签页列表 |
| `activeTabId` | string | - | 激活标签页 ID |
| `vertical` | boolean | false | 垂直标签页 |
| `closable` | boolean | false | 可关闭标签页 |
| `closeText` | string | '关闭' | 关闭按钮文字 |
| `transition` | string | 'fade' | 过渡动画 |
| `duration` | number | 300 | 动画时长 |

#### Tab 类型

```typescript
interface Tab {
  id: string;
  label: string;
  icon?: Component;
  content?: string;
  disabled?: boolean;
  closable?: boolean;
}
```

## 主题系统

### 主题切换

```vue
<template>
  <ThemeToggle />
</template>

<script setup lang="ts">
import { ThemeToggle } from './components/ui'
</script>
```

### 自定义主题

主题使用 CSS 变量定义在 `src/styles/themes.css` 文件中：

```css
:root {
  /* 暗色主题变量 - 科技深蓝主调 */
  --bg-primary: #0d1327;
  --bg-secondary: #14203d;
  --bg-tertiary: #1e2a4a;
  --bg-card: #25335a;
  --bg-hover: #2d3d6b;

  --text-primary: #e0e7ff;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --text-inverse: #0d1327;

  --border-color: #334466;
  --border-hover: #445588;

  --accent-primary: var(--blue-600);
  --accent-primary-hover: var(--blue-700);
  --accent-secondary: var(--blue-500);
  --accent-success: #10b981;
  --accent-warning: #f59e0b;
  --accent-danger: #ef4444;

  /* 蓝色配色系统 */
  --blue-50: #E8F0FE;
  --blue-100: #D2E3FC;
  --blue-200: #AECBFA;
  --blue-300: #8AB4F8;
  --blue-400: #669DF6;
  --blue-500: #4285F4;
  --blue-600: #1A73E8;
  --blue-700: #1967D2;
  --blue-800: #185ABC;
  --blue-900: #0D47A1;
}

[data-theme="light"] {
  /* 亮色主题变量 */
  --bg-primary: #f8fafc;
  --bg-secondary: #f1f5f9;
  --bg-tertiary: #e2e8f0;
  --bg-card: #ffffff;
  --bg-hover: #f1f5f9;

  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
  --text-inverse: #f8fafc;

  --border-color: #e2e8f0;
  --border-hover: #cbd5e1;

  --accent-primary: var(--blue-600);
  --accent-primary-hover: var(--blue-700);
  --accent-secondary: var(--blue-500);
  --accent-success: #059669;
  --accent-warning: #d97706;
  --accent-danger: #dc2626;
}
```

## 开发指南

### 项目结构

```
src/
├── components/
│   └── ui/                     # UI 组件库
│       ├── Button.vue         # 按钮组件
│       ├── Input.vue          # 输入框组件
│       ├── Card.vue           # 卡片组件
│       ├── Switch.vue         # 开关组件
│       ├── Loader.vue         # 加载器组件
│       ├── ThemeToggle.vue    # 主题切换组件
│       ├── Tag.vue            # 标签组件
│       ├── Badge.vue          # 徽章组件
│       ├── ProgressBar.vue    # 进度条组件
│       ├── Divider.vue        # 分割线组件
│       ├── Modal.vue          # 模态框组件
│       ├── Drawer.vue         # 抽屉组件
│       ├── Select.vue         # 下拉选择组件
│       ├── Checkbox.vue       # 复选框组件
│       ├── Radio.vue          # 单选框组件
│       ├── Textarea.vue       # 文本域组件
│       ├── DatePicker.vue     # 日期选择组件
│       ├── Slider.vue         # 滑块组件
│       ├── Menu.vue           # 菜单组件
│       ├── Tabs.vue           # 标签页组件
│       └── index.ts           # 组件入口文件
├── composables/
│   └── useTheme.ts            # 主题切换逻辑
├── styles/
│   └── themes.css             # 主题样式
├── App.vue                    # 组件演示页面
├── main.ts                    # 应用入口
└── vite-env.d.ts              # Vite 环境类型
```

### 组件开发规范

1. 每个组件独立封装在一个 Vue 单文件组件中
2. 使用 `<script setup lang="ts">` 语法
3. 定义清晰的 Props 和 Emits 类型
4. 使用 CSS 变量实现主题支持
5. 组件样式使用 scoped 作用域
6. 包含完整的类型定义

### 图标库

使用 [lucide-vue-next](https://lucide.dev/) 图标库：

```bash
pnpm install lucide-vue-next
```

使用方法：

```vue
<script setup lang="ts">
import { Search, Home, Settings } from 'lucide-vue-next'
</script>
```

## 浏览器支持

- Chrome/Edge (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Opera (最新版本)

## 许可证

MIT
