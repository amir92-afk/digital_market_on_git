import "./site-header.js";

const API_META = document.querySelector('meta[name="api-base-url"]');
const DEFAULT_API_BASE = window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
  ? "http://127.0.0.1:8080"
  : window.location.origin;

window.APP_CONFIG = {
  ...(window.APP_CONFIG || {}),
  apiBaseUrl: (API_META?.content || DEFAULT_API_BASE).trim().replace(/\/+$/, ""),
};

const ROUTES = {
  "/": {
    key: "home",
    view: "index.html",
    title: "دیجی‌فایل",
    load: () => import("./api.js"),
  },
  "/index.html": {
    key: "home",
    view: "index.html",
    title: "دیجی‌فایل",
    load: () => import("./api.js"),
  },
  "/product.html": {
    key: "product",
    view: "product.html",
    title: "جزئیات محصول | دیجی‌فایل",
    load: () => import("./product.js"),
  },
  "/newProduct.html": {
    key: "newProduct",
    view: "newProduct.html",
    title: "افزودن محصول | دیجی‌فایل",
    load: () => import("./product.js"),
  },
  "/cartOrder.html": {
    key: "cartOrder",
    view: "cartOrder.html",
    title: "سبد خرید | دیجی‌فایل",
    load: () => import("./cartOrder.js"),
  },
  "/checkout.html": {
    key: "checkout",
    view: "checkout.html",
    title: "تسویه حساب | دیجی‌فایل",
    load: () => import("./checkout.js"),
  },
  "/payment-success.html": {
    key: "payment-success",
    view: "payment-success.html",
    title: "نتیجه پرداخت | دیجی‌فایل",
    load: () => import("./payment-success.js"),
  },
  "/dashboard.html": {
    key: "dashboard",
    view: "dashboard.html",
    title: "داشبورد | دیجی‌فایل",
    load: () => import("./dashboard.js"),
  },
  "/admin-product.html": {
    key: "admin-product",
    view: "admin-product.html",
    title: "مدیریت محصولات | دیجی‌فایل",
    load: () => import("./admin-product.js"),
  },
  "/admin-ticket.html": {
    key: "admin-ticket",
    view: "admin-ticket.html",
    title: "مدیریت تیکت‌ها | دیجی‌فایل",
    load: () => import("./admin-ticket.js"),
  },
  "/seller-product.html": {
    key: "seller-product",
    view: "seller-product.html",
    title: "پنل فروشنده | دیجی‌فایل",
    load: () => import("./seller-product.js"),
  },
  "/edit-product.html": {
    key: "edit-product",
    view: "edit-product.html",
    title: "ویرایش محصول | دیجی‌فایل",
    load: () => import("./editProduct.js"),
  },
  "/my-ticket.html": {
    key: "my-ticket",
    view: "my-ticket.html",
    title: "تیکت‌های من | دیجی‌فایل",
    load: () => import("./my-ticket.js"),
  },
  "/newTicket.html": {
    key: "newTicket",
    view: "newTicket.html",
    title: "ارسال تیکت | دیجی‌فایل",
    load: () => import("./newTicket.js"),
  },
};

const appContent = document.getElementById("app-content");
let navigationSequence = 0;

function resolveRoute(pathname) {
  const normalizedPath = pathname.endsWith("/") && pathname !== "/"
    ? pathname.slice(0, -1)
    : pathname;
  return ROUTES[normalizedPath] || ROUTES["/index.html"];
}

function renderNavigationError(message) {
  const section = document.createElement("section");
  section.className = "spa-error container";
  section.setAttribute("role", "alert");

  const heading = document.createElement("h1");
  heading.textContent = "بارگذاری صفحه انجام نشد";
  const detail = document.createElement("p");
  detail.textContent = message;
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "btn-primary";
  retry.textContent = "تلاش دوباره";
  retry.addEventListener("click", () => renderRoute());

  section.append(heading, detail, retry);
  appContent.replaceChildren(section);
  appContent.setAttribute("aria-busy", "false");
}

async function renderRoute() {
  if (!appContent) return;
  const sequence = ++navigationSequence;
  const route = resolveRoute(window.location.pathname);
  window.__spaCurrentPage = route.key;
  document.title = route.title;
  appContent.setAttribute("aria-busy", "true");

  try {
    const viewUrl = new URL(`/views/${route.view}`, window.location.origin);
    const response = await fetch(viewUrl, { cache: "force-cache" });
    if (!response.ok) throw new Error(`قالب صفحه دریافت نشد (HTTP ${response.status}).`);
    const markup = await response.text();
    if (sequence !== navigationSequence) return;

    const view = document.createElement("div");
    view.className = "spa-page-view";
    view.dataset.page = route.key;
    view.innerHTML = markup;
    appContent.replaceChildren(view);

    await route.load();
    if (sequence !== navigationSequence) return;

    window.dispatchEvent(new CustomEvent("spa:page-loaded", {
      detail: { page: route.key, url: window.location.href },
    }));
    appContent.setAttribute("aria-busy", "false");

    if (route.key === "home" && window.location.hash) {
      const requestedView = window.location.hash.slice(1).toLowerCase();
      if (requestedView === "login" || requestedView === "register") {
        window.dispatchEvent(new CustomEvent("spa:open-auth", {
          detail: { view: requestedView },
        }));
      }
    }

    if (!window.location.hash) window.scrollTo(0, 0);
  } catch (error) {
    if (sequence !== navigationSequence) return;
    console.error("SPA route loading failed:", error);
    renderNavigationError("ارتباط با سرور برقرار نشد یا فایل صفحه در دسترس نیست. دوباره تلاش کنید.");
  }
}

function navigateTo(target, options = {}) {
  const nextUrl = new URL(target, window.location.href);
  if (nextUrl.origin !== window.location.origin) {
    window.location.assign(nextUrl.href);
    return;
  }

  const route = ROUTES[nextUrl.pathname] || (nextUrl.pathname === "/" ? ROUTES["/"] : null);
  if (!route) {
    window.location.assign(nextUrl.href);
    return;
  }

  const destination = nextUrl.pathname + nextUrl.search + nextUrl.hash;
  const current = window.location.pathname + window.location.search + window.location.hash;
  if (destination !== current) {
    const method = options.replace ? "replaceState" : "pushState";
    window.history[method]({}, "", destination);
  }

  renderRoute();
}

window.spaNavigate = navigateTo;

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const anchor = event.target.closest("a[href]");
  if (!anchor || anchor.target || anchor.hasAttribute("download") ||
      anchor.relList.contains("external")) return;

  const targetUrl = new URL(anchor.href, window.location.href);
  if (targetUrl.origin !== window.location.origin) return;

  const hasRoute = Boolean(ROUTES[targetUrl.pathname] ||
    (targetUrl.pathname.endsWith("/") && targetUrl.pathname === "/"));
  if (!hasRoute) return;

  event.preventDefault();
  navigateTo(targetUrl.href);
});

window.addEventListener("popstate", renderRoute);

function boot() {
  renderRoute();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
