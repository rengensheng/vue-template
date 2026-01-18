<script setup lang="ts">
import { ref } from "vue";
import { Search, AlertCircle, CheckCircle, XCircle } from "lucide-vue-next";
import {
  Button,
  Input,
  Card,
  Switch,
  Loader,
  ThemeToggle,
  Tag,
  Badge,
  ProgressBar,
  Divider,
  Modal,
  Drawer,
  Select,
  Checkbox,
  Radio,
  Textarea,
  DatePicker,
  Slider,
} from "./components/ui";

const inputValue = ref("");
const switchValue = ref(false);
const showModal = ref(false);
const showDrawer = ref(false);
const progress = ref(65);

// 新增表单相关数据
const selectValue = ref("");
const checkboxValue = ref(false);
const radioValue = ref("option1");
const textareaValue = ref("");
const dateValue = ref<Date | null>(new Date());
const sliderValue = ref(50);

const selectOptions = [
  { value: "option1", label: "选项 1" },
  { value: "option2", label: "选项 2" },
  { value: "option3", label: "选项 3" },
  { value: "option4", label: "选项 4" },
];

const radioOptions = [
  { value: "option1", label: "选项 1" },
  { value: "option2", label: "选项 2" },
  { value: "option3", label: "选项 3" },
];

const handleButtonClick = () => {
  console.log("Button clicked");
};

const handleInputUpdate = (value: string) => {
  console.log("Input value updated:", value);
};

const handleTagClose = () => {
  console.log("Tag closed");
};

const openModal = () => {
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const openDrawer = () => {
  showDrawer.value = true;
};

const closeDrawer = () => {
  showDrawer.value = false;
};

const incrementProgress = () => {
  if (progress.value < 100) {
    progress.value += 5;
  }
};

const decrementProgress = () => {
  if (progress.value > 0) {
    progress.value -= 5;
  }
};
</script>

<template>
  <div class="app">
    <!-- 顶部导航栏 -->
    <header class="app-header">
      <h1 class="app-title">Neon UI</h1>
      <div class="app-actions">
        <ThemeToggle />
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="app-main">
      <!-- 介绍 -->
      <section class="section">
        <h2 class="section-title">Neon UI 组件库</h2>
        <p class="section-description">
          一个精致、紧凑、具有科技感的 Vue 3 UI 组件库，支持亮色和暗色主题切换。
        </p>
      </section>

      <!-- 按钮组件 -->
      <section class="section">
        <h2 class="section-title">按钮组件 (Button)</h2>
        <div class="component-demo">
          <Button label="主要按钮" variant="primary" @click="handleButtonClick" />
          <Button label="次要按钮" variant="secondary" @click="handleButtonClick" />
          <Button label="轮廓按钮" variant="outline" @click="handleButtonClick" />
          <Button label="幽灵按钮" variant="ghost" @click="handleButtonClick" />
          <Button label="危险按钮" variant="danger" @click="handleButtonClick" />
        </div>
      </section>

      <!-- 按钮大小 -->
      <section class="section">
        <h3 class="section-subtitle">按钮大小</h3>
        <div class="component-demo">
          <Button label="小按钮" size="sm" @click="handleButtonClick" />
          <Button label="中按钮" size="md" @click="handleButtonClick" />
          <Button label="大按钮" size="lg" @click="handleButtonClick" />
        </div>
      </section>

      <!-- 按钮加载状态 -->
      <section class="section">
        <h3 class="section-subtitle">按钮加载状态</h3>
        <div class="component-demo">
          <Button label="加载中" loading @click="handleButtonClick" />
          <Button label="禁用按钮" disabled @click="handleButtonClick" />
        </div>
      </section>

      <!-- 输入框组件 -->
      <section class="section">
        <h2 class="section-title">输入框组件 (Input)</h2>
        <div class="component-demo">
          <Input
            v-model="inputValue"
            placeholder="请输入内容..."
            :icon="Search"
            @update:modelValue="handleInputUpdate"
          />
        </div>
        <p class="component-info">输入内容: {{ inputValue }}</p>
      </section>

      <!-- 卡片组件 -->
      <section class="section">
        <h2 class="section-title">卡片组件 (Card)</h2>
        <div class="component-demo card-demo">
          <Card title="示例卡片" hoverable>
            <p>这是一个卡片组件的示例内容。卡片支持悬停效果，点击可以触发交互。</p>
            <div class="card-actions">
              <Button label="详情" variant="primary" size="sm" />
              <Button label="关闭" variant="outline" size="sm" />
            </div>
          </Card>
        </div>
      </section>

      <!-- 开关组件 -->
      <section class="section">
        <h2 class="section-title">开关组件 (Switch)</h2>
        <div class="component-demo">
          <Switch v-model="switchValue" label="启用功能" />
        </div>
        <p class="component-info">开关状态: {{ switchValue ? '开启' : '关闭' }}</p>
      </section>

      <!-- 标签组件 -->
      <section class="section">
        <h2 class="section-title">标签组件 (Tag)</h2>
        <div class="component-demo">
          <Tag label="主要标签" variant="primary" />
          <Tag label="次要标签" variant="secondary" />
          <Tag label="成功标签" variant="success" />
          <Tag label="警告标签" variant="warning" />
          <Tag label="危险标签" variant="danger" />
        </div>
      </section>

      <!-- 标签样式 -->
      <section class="section">
        <h3 class="section-subtitle">标签样式</h3>
        <div class="component-demo">
          <Tag label="轮廓标签" variant="primary" outline />
          <Tag label="圆角标签" variant="secondary" rounded />
          <Tag label="可关闭标签" variant="success" closable @close="handleTagClose" />
          <Tag label="带图标标签" variant="warning" :icon="AlertCircle" />
        </div>
      </section>

      <!-- 徽章组件 -->
      <section class="section">
        <h2 class="section-title">徽章组件 (Badge)</h2>
        <div class="component-demo">
          <Badge content="新" variant="primary" />
          <Badge content="热门" variant="secondary" />
          <Badge content="推荐" variant="success" />
          <Badge content="警告" variant="warning" />
          <Badge content="危险" variant="danger" />
        </div>
      </section>

      <!-- 徽章样式 -->
      <section class="section">
        <h3 class="section-subtitle">徽章样式</h3>
        <div class="component-demo">
          <Badge content="轮廓" variant="primary" outline />
          <Badge content="胶囊" variant="secondary" pill />
          <Badge content="带图标" variant="success" :icon="CheckCircle" />
        </div>
      </section>

      <!-- 进度条组件 -->
      <section class="section">
        <h2 class="section-title">进度条组件 (ProgressBar)</h2>
        <div class="component-demo">
          <ProgressBar :progress="progress" label="任务进度" striped animated />
          <div class="progress-controls">
            <Button label="减少" size="sm" @click="decrementProgress" />
            <Button label="增加" size="sm" @click="incrementProgress" />
          </div>
        </div>
      </section>

      <!-- 进度条变体 -->
      <section class="section">
        <h3 class="section-subtitle">进度条变体</h3>
        <div class="component-demo">
          <ProgressBar :progress="45" variant="primary" />
          <ProgressBar :progress="70" variant="secondary" />
          <ProgressBar :progress="30" variant="success" />
          <ProgressBar :progress="85" variant="warning" />
          <ProgressBar :progress="95" variant="danger" />
        </div>
      </section>

      <!-- 分割线组件 -->
      <section class="section">
        <h2 class="section-title">分割线组件 (Divider)</h2>
        <div class="component-demo">
          <div class="divider-demo">
            <p>分割线上方内容</p>
            <Divider content="分割线" />
            <p>分割线下方内容</p>
          </div>
        </div>
      </section>

      <!-- 模态框组件 -->
      <section class="section">
        <h2 class="section-title">模态框组件 (Modal)</h2>
        <div class="component-demo">
          <Button label="打开模态框" variant="primary" @click="openModal" />
        </div>
      </section>

      <!-- 抽屉组件 -->
      <section class="section">
        <h2 class="section-title">抽屉组件 (Drawer)</h2>
        <div class="component-demo">
          <Button label="打开抽屉" variant="secondary" @click="openDrawer" />
        </div>
      </section>

      <!-- 下拉选择组件 -->
      <section class="section">
        <h2 class="section-title">下拉选择组件 (Select)</h2>
        <div class="component-demo">
          <Select
            v-model="selectValue"
            :options="selectOptions"
            placeholder="请选择..."
          />
        </div>
        <p class="component-info">选中值: {{ selectValue }}</p>
      </section>

      <!-- 复选框组件 -->
      <section class="section">
        <h2 class="section-title">复选框组件 (Checkbox)</h2>
        <div class="component-demo">
          <Checkbox v-model="checkboxValue" label="同意条款" />
        </div>
        <p class="component-info">选中状态: {{ checkboxValue }}</p>
      </section>

      <!-- 单选框组件 -->
      <section class="section">
        <h2 class="section-title">单选框组件 (Radio)</h2>
        <div class="component-demo">
          <Radio
            v-for="option in radioOptions"
            :key="option.value"
            v-model="radioValue"
            :value="option.value"
            :label="option.label"
          />
        </div>
        <p class="component-info">选中值: {{ radioValue }}</p>
      </section>

      <!-- 文本域组件 -->
      <section class="section">
        <h2 class="section-title">文本域组件 (Textarea)</h2>
        <div class="component-demo">
          <Textarea
            v-model="textareaValue"
            placeholder="请输入内容..."
            :rows="4"
            :maxlength="200"
          />
        </div>
        <p class="component-info">输入内容: {{ textareaValue }}</p>
      </section>

      <!-- 日期选择组件 -->
      <section class="section">
        <h2 class="section-title">日期选择组件 (DatePicker)</h2>
        <div class="component-demo">
          <DatePicker v-model="dateValue" placeholder="选择日期" />
        </div>
        <p class="component-info">
          选中日期: {{ dateValue ? dateValue.toLocaleDateString() : '' }}
        </p>
      </section>

      <!-- 滑块组件 -->
      <section class="section">
        <h2 class="section-title">滑块组件 (Slider)</h2>
        <div class="component-demo">
          <Slider
            v-model="sliderValue"
            label="音量"
            :min="0"
            :max="100"
            :step="5"
            :format="(value) => `${value}%`"
          />
        </div>
        <p class="component-info">滑块值: {{ sliderValue }}</p>
      </section>

      <!-- 加载器组件 -->
      <section class="section">
        <h2 class="section-title">加载器组件 (Loader)</h2>
        <div class="component-demo">
          <Loader size="sm" label="加载中..." />
          <Loader size="md" label="处理中..." />
          <Loader size="lg" label="数据加载中..." />
        </div>
      </section>
    </main>

    <!-- 模态框 -->
    <Modal v-model="showModal" title="示例模态框" size="md">
      <p>这是一个模态框的示例内容。模态框可以用于展示重要信息、表单或者确认对话框。</p>
      <p>您可以在模态框中放置任何内容，包括表单、图片、表格等。</p>
      <template #footer>
        <Button label="取消" variant="outline" @click="closeModal" />
        <Button label="确认" variant="primary" @click="closeModal" />
      </template>
    </Modal>

    <!-- 抽屉 -->
    <Drawer v-model="showDrawer" title="示例抽屉" position="right" size="md">
      <p>这是一个抽屉组件的示例内容。抽屉可以从屏幕的任意一侧滑入，适合展示辅助信息或操作选项。</p>
      <div class="drawer-content">
        <div class="drawer-item">
          <h4>抽屉内容项 1</h4>
          <p>这是抽屉中的第一个内容项。</p>
        </div>
        <div class="drawer-item">
          <h4>抽屉内容项 2</h4>
          <p>这是抽屉中的第二个内容项。</p>
        </div>
      </div>
      <template #footer>
        <Button label="关闭" variant="primary" @click="closeDrawer" />
      </template>
    </Drawer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: all var(--transition-base);
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-card);
}

.app-title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app-actions {
  display: flex;
  gap: 12px;
}

.app-main {
  flex: 1;
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.section {
  margin-bottom: 60px;
}

.section-title {
  margin: 0 0 20px 0;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
}

.section-subtitle {
  margin: 0 0 16px 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-secondary);
}

.section-description {
  margin: 0 0 20px 0;
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.component-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  margin-bottom: 16px;
}

.card-demo {
  width: 100%;
}

.card-demo .card {
  width: 100%;
  max-width: 600px;
}

.card-actions {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.component-info {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
  font-family: monaco, consolas, "Liberation Mono", monospace;
  background-color: var(--bg-secondary);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  display: inline-block;
}

/* 进度条控制样式 */
.progress-controls {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

/* 分割线演示样式 */
.divider-demo {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: var(--text-primary);
}

/* 抽屉内容样式 */
.drawer-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.drawer-item {
  padding: 16px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.drawer-item h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.drawer-item p {
  margin: 0;
  font-size: 14px;
  color: var(--text-secondary);
}
</style>
