<template>
  <div class="date-picker-wrapper">
    <div class="date-input-wrapper">
      <input
        type="text"
        :value="formattedDate"
        :placeholder="placeholder"
        :disabled="disabled"
        @focus="openCalendar"
        @click="openCalendar"
        class="date-input"
        readonly
      />
      <Calendar class="date-icon" />
    </div>
    <transition name="fade">
      <div
        v-if="isOpen"
        class="date-picker-calendar"
        @click.outside="closeCalendar"
      >
        <div class="calendar-header">
          <button class="calendar-nav" @click="previousMonth" :disabled="disabled">
            <ChevronLeft class="calendar-nav-icon" />
          </button>
          <h3 class="calendar-month">{{ currentMonthName }} {{ currentYear }}</h3>
          <button class="calendar-nav" @click="nextMonth" :disabled="disabled">
            <ChevronRight class="calendar-nav-icon" />
          </button>
        </div>
        <div class="calendar-weekdays">
          <span v-for="day in weekdays" :key="day" class="weekday">{{ day }}</span>
        </div>
        <div class="calendar-days">
          <div
            v-for="(day, index) in calendarDays"
            :key="index"
            class="calendar-day"
            :class="{
              'calendar-day--other': day.month !== currentMonth,
              'calendar-day--selected': isSelected(day),
              'calendar-day--today': isToday(day),
              'calendar-day--disabled': day.disabled || disabled,
              'calendar-day--hover': hoveredDay === index && !day.disabled && !disabled
            }"
            @click="selectDate(day)"
            @mouseenter="hoveredDay = index"
            @mouseleave="hoveredDay = -1"
          >
            {{ day.day }}
          </div>
        </div>
        <div class="calendar-footer">
          <button class="calendar-today" @click="selectToday" :disabled="disabled">
            今天
          </button>
          <button class="calendar-clear" @click="clearDate" :disabled="disabled">
            清除
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-vue-next";

interface Props {
  modelValue?: Date | null;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
}

interface Emits {
  (e: "update:modelValue", value: Date | null): void;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "选择日期",
  disabled: false,
});

const emit = defineEmits<Emits>();

const isOpen = ref(false);
const hoveredDay = ref(-1);
const currentDate = ref(props.modelValue || new Date());
const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

const currentYear = computed(() => currentDate.value.getFullYear());
const currentMonth = computed(() => currentDate.value.getMonth());
const currentMonthName = computed(() => {
  const months = [
    "一月", "二月", "三月", "四月", "五月", "六月",
    "七月", "八月", "九月", "十月", "十一月", "十二月"
  ];
  return months[currentMonth.value];
});

const formattedDate = computed(() => {
  if (!props.modelValue) return "";
  const year = props.modelValue.getFullYear();
  const month = String(props.modelValue.getMonth() + 1).padStart(2, "0");
  const day = String(props.modelValue.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
});

const calendarDays = computed(() => {
  const days: any[] = [];
  const firstDay = new Date(currentYear.value, currentMonth.value, 1);
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0);
  const prevLastDay = new Date(currentYear.value, currentMonth.value, 0);

  // 上个月的天数
  const prevDays = firstDay.getDay();
  for (let i = prevDays - 1; i >= 0; i--) {
    const date = new Date(currentYear.value, currentMonth.value - 1, prevLastDay.getDate() - i);
    days.push({
      day: prevLastDay.getDate() - i,
      month: currentMonth.value - 1,
      date,
      disabled: isDateDisabled(date)
    });
  }

  // 当月的天数
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const date = new Date(currentYear.value, currentMonth.value, i);
    days.push({
      day: i,
      month: currentMonth.value,
      date,
      disabled: isDateDisabled(date)
    });
  }

  // 下个月的天数
  const nextDays = 42 - days.length;
  for (let i = 1; i <= nextDays; i++) {
    const date = new Date(currentYear.value, currentMonth.value + 1, i);
    days.push({
      day: i,
      month: currentMonth.value + 1,
      date,
      disabled: isDateDisabled(date)
    });
  }

  return days;
});

const isDateDisabled = (date: Date) => {
  if (props.minDate && date < props.minDate) return true;
  if (props.maxDate && date > props.maxDate) return true;
  return false;
};

const isSelected = (day: any) => {
  if (!props.modelValue) return false;
  const modelDate = new Date(props.modelValue);
  const dayDate = new Date(day.date);
  return modelDate.toDateString() === dayDate.toDateString();
};

const isToday = (day: any) => {
  const today = new Date();
  const dayDate = new Date(day.date);
  return today.toDateString() === dayDate.toDateString();
};

const openCalendar = () => {
  if (props.disabled) return;
  isOpen.value = true;
  if (props.modelValue) {
    currentDate.value = new Date(props.modelValue);
  }
};

const closeCalendar = () => {
  isOpen.value = false;
};

const selectDate = (day: any) => {
  if (day.disabled || props.disabled) return;
  emit("update:modelValue", day.date);
  closeCalendar();
};

const selectToday = () => {
  if (props.disabled) return;
  emit("update:modelValue", new Date());
  closeCalendar();
};

const clearDate = () => {
  if (props.disabled) return;
  emit("update:modelValue", null);
  closeCalendar();
};

const previousMonth = () => {
  if (props.disabled) return;
  currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1);
};

const nextMonth = () => {
  if (props.disabled) return;
  currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1);
};

onMounted(() => {
  if (props.modelValue) {
    currentDate.value = new Date(props.modelValue);
  }
});
</script>

<style scoped>
.date-picker-wrapper {
  position: relative;
  width: 100%;
  max-width: 300px;
}

.date-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.date-input {
  width: 100%;
  padding: 10px 12px 10px 36px;
  font-size: 14px;
  font-family: inherit;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-card);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
  outline: none;
}

.date-input:hover:not(:disabled) {
  border-color: var(--border-hover);
  background-color: var(--bg-hover);
}

.date-input:focus:not(:disabled) {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
}

.date-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.date-icon {
  position: absolute;
  left: 12px;
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
  pointer-events: none;
}

.date-picker-calendar {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: 300px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  padding: 16px;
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

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.calendar-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: none;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.calendar-nav:hover:not(:disabled) {
  background-color: var(--bg-hover);
  border-color: var(--border-hover);
}

.calendar-nav:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.calendar-month {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.calendar-nav-icon {
  width: 16px;
  height: 16px;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  text-align: center;
}

.weekday {
  padding: 4px;
  font-weight: 500;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.calendar-day {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  background-color: var(--bg-secondary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.calendar-day--other {
  color: var(--text-muted);
  opacity: 0.5;
}

.calendar-day--selected {
  background-color: var(--accent-primary);
  color: white;
}

.calendar-day--today {
  border: 2px solid var(--accent-primary);
}

.calendar-day--disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.calendar-day--hover:not(.calendar-day--disabled) {
  background-color: var(--bg-hover);
}

.calendar-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}

.calendar-today,
.calendar-clear {
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.calendar-today:hover:not(:disabled),
.calendar-clear:hover:not(:disabled) {
  background-color: var(--bg-hover);
  border-color: var(--border-hover);
}

.calendar-today:disabled,
.calendar-clear:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
