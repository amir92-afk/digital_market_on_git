import { getCartQuantity } from "./cart-storage.js";

function readStoredUser() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user && typeof user === "object" && !Array.isArray(user) ? user : null;
  } catch {
    return null;
  }
}

function createHeaderLink(label, href, variant = "neutral") {
  const link = document.createElement("a");
  link.className = "header-action header-action-" + variant;
  link.href = href;
  link.textContent = label;
  return link;
}

function logoutAndReturnHome() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.dispatchEvent(new Event("authStateChanged"));
  if (window.spaNavigate) window.spaNavigate("index.html", { replace: true });
  else window.location.replace("index.html");
}

function renderSiteHeader() {
  const actions = document.querySelector("[data-site-header]");
  const user = readStoredUser();
  const isLoggedIn = Boolean(user && localStorage.getItem("token"));

  if (actions) {
    actions.replaceChildren();
    actions.appendChild(createHeaderLink("صفحه اصلی", "index.html"));

    const cartLink = createHeaderLink("🛒", "cartOrder.html");
    cartLink.classList.add("header-cart-link");
    cartLink.setAttribute("aria-label", "سبد خرید");
    cartLink.setAttribute("title", "سبد خرید");

    const cartCount = document.createElement("span");
    cartCount.className = "header-cart-count";
    cartCount.textContent = new Intl.NumberFormat("fa-IR").format(getCartQuantity());
    cartLink.appendChild(cartCount);
    actions.appendChild(cartLink);

    if (isLoggedIn) {
      actions.appendChild(createHeaderLink("داشبورد", "dashboard.html", "primary"));
      actions.appendChild(
        createHeaderLink(
          "تیکت‌ها",
          user.role === "admin" ? "admin-ticket.html" : "my-ticket.html",
          "primary",
        ),
      );

      if (user.role === "seller" || user.role === "admin") {
        actions.appendChild(createHeaderLink("افزودن محصول", "newProduct.html", "primary"));
      }

      const name = document.createElement("span");
      name.className = "header-user-name";
      name.textContent = user.name || user.email || "کاربر";
      actions.appendChild(name);

      const logoutButton = document.createElement("button");
      logoutButton.type = "button";
      logoutButton.className = "header-action header-action-danger";
      logoutButton.textContent = "خروج";
      logoutButton.addEventListener("click", logoutAndReturnHome);
      actions.appendChild(logoutButton);
    } else {
      actions.appendChild(createHeaderLink("ورود", "index.html#login"));
      actions.appendChild(createHeaderLink("ثبت‌نام", "index.html#register", "primary"));
    }
  }

  const dashboardLogout = document.getElementById("logoutBtn");
  if (dashboardLogout) {
    dashboardLogout.addEventListener("click", logoutAndReturnHome);
  }
}

function refreshHeaderCartCount() {
  const count = document.querySelector("[data-site-header] .header-cart-count");
  if (count) count.textContent = new Intl.NumberFormat("fa-IR").format(getCartQuantity());
}

document.addEventListener("DOMContentLoaded", renderSiteHeader);
window.addEventListener("authStateChanged", renderSiteHeader);
window.addEventListener("spa:page-loaded", renderSiteHeader);
window.addEventListener("cartUpdated", refreshHeaderCartCount);
window.addEventListener("storage", (event) => {
  if (event.key === "user" || event.key === "token" || event.key === null) {
    renderSiteHeader();
  } else if (typeof event.key === "string" && event.key.startsWith("order_")) {
    refreshHeaderCartCount();
  }
});
