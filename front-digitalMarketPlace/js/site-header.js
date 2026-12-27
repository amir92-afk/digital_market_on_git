function readStoredUser() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user && typeof user === "object" && !Array.isArray(user) ? user : null;
  } catch {
    return null;
  }
}

function getCartQuantity() {
  try {
    const orders = JSON.parse(localStorage.getItem("order") || "[]");
    if (!Array.isArray(orders)) return 0;
    return orders.reduce((total, item) => {
      const quantity = Number(item && item.quantity);
      return total + (Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 1);
    }, 0);
  } catch {
    return 0;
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
  window.location.replace("index.html");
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
  if (count) {
    count.textContent = new Intl.NumberFormat("fa-IR").format(getCartQuantity());
  }
}

document.addEventListener("DOMContentLoaded", renderSiteHeader);
window.addEventListener("authStateChanged", renderSiteHeader);
window.addEventListener("cartUpdated", refreshHeaderCartCount);
window.addEventListener("storage", refreshHeaderCartCount);
