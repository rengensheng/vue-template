<template>
  <div class="progress-container">
    <div v-if="label" class="progress-label">
      {{ label }}
      <span v-if="showPercentage" class="progress-percentage">
        {{ Math.round(progress) }}%
      </span>
    </div>
    <div class="progress-bar" :class="{ 'progress-bar--striped': striped, 'progress-bar--animated': animated }">
      <div
        class="progress-fill"
        :class="`progress-fill-${variant}`"
        :style="{ width: `${progress}%` }"
      ></div>
    </div>
    <div v-if="showPercentage && !label" class="progress-percentage-right">
      {{ Math.round(progress) }}%
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  progress: number;
  label?: string;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger";
  striped?: boolean;
  animated?: boolean;
  showPercentage?: boolean;
  height?: string;
}

const props = withDefaults(defineProps<Props>(), {
  progress: 0,
  variant: "primary",
  striped: false,
  animated: false,
  showPercentage: true,
  height: "6px",
});
</script>

<style scoped>
.progress-container {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  max-width: 100%;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.progress-percentage {
  font-size: 12px;
  color: var(--text-secondary);
}

.progress-bar {
  position: relative;
  width: 100%;
  height: var(--height, 6px);
  background-color: var(--bg-secondary);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.progress-bar--striped .progress-fill {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.15) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.15) 50%,
    rgba(255, 255, 255, 0.15) 75%,
    transparent 75%,
    transparent
  );
  background-size: 1rem 1rem;
}

.progress-bar--animated .progress-fill {
  animation: progress-stripes 1s linear infinite;
}

@keyframes progress-stripes {
  0% {
    background-position: 1rem 0;
  }
  100% {
    background-position: 0 0;
  }
}

.progress-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: var(--accent-primary);
  border-radius: var(--radius-sm);
  transition: width var(--transition-slow) ease;
}

.progress-fill-primary {
  background-color: var(--accent-primary);
}

.progress-fill-secondary {
  background-color: var(--accent-secondary);
}

.progress-fill-success {
  background-color: var(--accent-success);
}

.progress-fill-warning {
  background-color: var(--accent-warning);
}

.progress-fill-danger {
  background-color: var(--accent-danger);
}

.progress-percentage-right {
  align-self: flex-end;
  font-size: 12px;
  color: var(--text-secondary);
}
</style>
