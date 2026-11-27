document.addEventListener("DOMContentLoaded", () => {
  // 1. Interactive Workspace Mockup Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      const activePanel = document.getElementById(`panel-${target}`);
      if (activePanel) activePanel.classList.add("active");
    });
  });

  // 2. Smooth Theme Sync + Dynamic Favicon (Dark-Icon.png / Light-Icon.png)
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const favicon = document.getElementById("favicon");
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getResolvedTheme() {
    const manual = root.getAttribute("data-theme");
    if (manual === "light" || manual === "dark") return manual;
    return systemDarkQuery.matches ? "dark" : "light";
  }

  function applyTheme(theme, persist = false) {
    if (persist) {
      root.setAttribute("data-theme", theme);
      localStorage.setItem("sublayer-theme", theme);
    }
    if (favicon) {
      favicon.href = theme === "dark" ? "Dark-Icon.png" : "Light-Icon.png";
    }
  }

  // Initialize on load
  const savedTheme = localStorage.getItem("sublayer-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme, true);
  } else {
    applyTheme(getResolvedTheme(), false);
  }

  // Update favicon automatically if OS theme changes while open
  systemDarkQuery.addEventListener("change", (e) => {
    if (!localStorage.getItem("sublayer-theme")) {
      applyTheme(e.matches ? "dark" : "light", false);
    }
  });

  // Manual toggle button
  themeToggle?.addEventListener("click", () => {
    const next = getResolvedTheme() === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });
});
