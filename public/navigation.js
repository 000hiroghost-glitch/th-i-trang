"use strict";

(() => {
  const nav = document.querySelector(".primary-nav");
  const header = document.querySelector(".site-header");
  if (!nav || !header) return;

  const sidebar = document.createElement("aside");
  sidebar.className = "site-sidebar";
  sidebar.id = "site-sidebar";
  sidebar.setAttribute("aria-label", "Điều hướng chính");
  sidebar.innerHTML = `
    <div class="site-sidebar-heading">
      <span>Điều hướng</span>
      <button class="site-sidebar-collapse" type="button" aria-label="Thu gọn thanh điều hướng" aria-expanded="true">‹</button>
      <button class="site-sidebar-close" type="button" aria-label="Đóng menu">×</button>
    </div>`;
  const navIcons = ["⌂", "▦", "i", "✉"];
  nav.querySelectorAll("a").forEach((link, index) => {
    link.dataset.icon = navIcons[index] || "•";
    link.dataset.tooltip = link.textContent.trim();
    link.removeAttribute("title");
  });
  sidebar.append(nav);
  document.body.prepend(sidebar);

  const toggle = document.createElement("button");
  toggle.className = "site-nav-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Mở menu điều hướng");
  toggle.setAttribute("aria-controls", sidebar.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<span></span><span></span><span></span>';
  header.prepend(toggle);

  const closeButton = sidebar.querySelector(".site-sidebar-close");
  const collapseButton = sidebar.querySelector(".site-sidebar-collapse");
  const overlay = document.createElement("button");
  overlay.className = "site-sidebar-overlay";
  overlay.type = "button";
  overlay.setAttribute("aria-label", "Đóng menu điều hướng");
  overlay.hidden = true;
  document.body.append(overlay);
  document.body.classList.add("has-site-sidebar");

  const mobileQuery = window.matchMedia("(max-width: 767px)");
  try {
    const collapsed = localStorage.getItem("kcj-sidebar-collapsed") === "true";
    if (collapsed) {
      document.body.classList.add("is-sidebar-collapsed");
    }
    collapseButton.setAttribute("aria-expanded", String(!collapsed));
    collapseButton.setAttribute(
      "aria-label",
      collapsed ? "Mở rộng thanh điều hướng" : "Thu gọn thanh điều hướng"
    );
  } catch (error) {
    console.error("Không thể đọc trạng thái thanh điều hướng:", error);
  }
  collapseButton.addEventListener("click", () => {
    if (mobileQuery.matches) return;
    const collapsed = document.body.classList.toggle("is-sidebar-collapsed");
    collapseButton.setAttribute("aria-expanded", String(!collapsed));
    collapseButton.setAttribute(
      "aria-label",
      collapsed ? "Mở rộng thanh điều hướng" : "Thu gọn thanh điều hướng"
    );
    try {
      localStorage.setItem("kcj-sidebar-collapsed", String(collapsed));
    } catch (error) {
      console.error("Không thể lưu trạng thái thanh điều hướng:", error);
    }
  });
  const setOpen = isOpen => {
    const open = mobileQuery.matches && isOpen;
    sidebar.classList.toggle("is-open", open);
    sidebar.inert = mobileQuery.matches && !open;
    overlay.hidden = !open;
    document.body.classList.toggle("site-nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng menu điều hướng" : "Mở menu điều hướng");
    if (open) closeButton.focus();
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  closeButton.addEventListener("click", () => {
    setOpen(false);
    toggle.focus();
  });
  overlay.addEventListener("click", () => {
    setOpen(false);
    toggle.focus();
  });
  sidebar.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  mobileQuery.addEventListener("change", () => setOpen(false));
})();
