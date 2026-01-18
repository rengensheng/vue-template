import { ref, watch, onMounted } from "vue";

type Theme = "dark" | "light";

export function useTheme() {
  const theme = ref<Theme>("dark");

  // 从 localStorage 中获取主题设置
  const loadTheme = () => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: light)")
      .matches
      ? "light"
      : "dark";

    return savedTheme || systemTheme;
  };

  // 应用主题到 DOM
  const applyTheme = (newTheme: Theme) => {
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // 初始化主题
  onMounted(() => {
    const initialTheme = loadTheme();
    theme.value = initialTheme;
    applyTheme(initialTheme);
  });

  // 监听主题变化
  watch(theme, (newTheme) => {
    applyTheme(newTheme);
  });

  // 切换主题
  const toggleTheme = () => {
    theme.value = theme.value === "dark" ? "light" : "dark";
  };

  return {
    theme,
    toggleTheme,
  };
}
