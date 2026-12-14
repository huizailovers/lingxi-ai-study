(() => {
  const current = document.currentScript.dataset.style;
  const storageKey = "lingxi-style";

  function equivalentPage() {
    const directory = current === "academy" ? "themes/anime/" : "../../";
    return directory + location.pathname.split("/").pop() + location.search + location.hash;
  }

  function restoreStyle() {
    let saved;
    try {
      saved = localStorage.getItem(storageKey);
    } catch {
      return;
    }
    if ((saved === "academy" || saved === "anime") && saved !== current) {
      location.replace(equivalentPage());
    }
  }

  restoreStyle();
  window.addEventListener("pageshow", event => {
    if (event.persisted) restoreStyle();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const group = document.createElement("div");
    group.className = "style-switch";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "视觉风格");
    for (const [style, label] of [["academy", "学院"], ["anime", "二次元"]]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.setAttribute("aria-pressed", String(style === current));
      button.addEventListener("click", () => {
        try {
          localStorage.setItem(storageKey, style);
        } catch {
          // 禁用本地存储时仍允许手动切换。
        }
        if (style !== current) location.replace(equivalentPage());
      });
      group.append(button);
    }
    document.querySelector("header .brand").after(group);
  });
})();
