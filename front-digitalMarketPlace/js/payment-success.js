import { authFetch } from "./authFetch.js";

document.addEventListener("DOMContentLoaded", async () => {
  const state = document.getElementById("paymentState");
  const content = document.getElementById("paymentContent");
  const authority = new URLSearchParams(window.location.search).get("authority");

  if (!authority) {
    showError("شناسه پرداخت در آدرس صفحه وجود ندارد. برای بررسی سفارش وارد حساب کاربری شوید.");
    return;
  }

  try {
    const response = await authFetch(
      "http://127.0.0.1:8080/product/payment-result/" + encodeURIComponent(authority),
    );
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || "امکان دریافت اطلاعات پرداخت وجود ندارد.");
    }

    if (!data.transactionRef || !Array.isArray(data.orders) || data.orders.length === 0) {
      throw new Error("اطلاعات سفارش تأییدشده ناقص است.");
    }

    document.getElementById("transactionRef").textContent = String(data.transactionRef);
    document.getElementById("paymentTotal").textContent = formatMoney(data.total);
    document.getElementById("paymentDate").textContent = data.paidAt
      ? new Date(data.paidAt).toLocaleString("fa-IR")
      : "ثبت نشده";

    const products = document.getElementById("paymentProducts");
    products.replaceChildren();

    data.orders.forEach((order) => {
      const item = document.createElement("li");
      const title = document.createElement("span");
      const amount = document.createElement("strong");
      title.textContent = order.product?.title || "محصول";
      amount.className = "product-amount";
      amount.textContent = formatMoney(order.amount);
      item.append(title, amount);
      products.appendChild(item);
    });

    document.getElementById("paymentHeading").textContent = "پرداخت با موفقیت انجام شد";
    document.getElementById("paymentDescription").textContent = "سفارش شما با موفقیت ثبت شد. اطلاعات تراکنش و محصولات خریداری‌شده در ادامه نمایش داده می‌شود.";
    document.getElementById("paymentSuccessIcon").hidden = false;

    clearPurchasedCart();
    state.hidden = true;
    content.hidden = false;
    startRedirectCountdown();
  } catch (error) {
    showError(error.message || "خطا در دریافت اطلاعات پرداخت.");
  }

  function showError(message) {
    document.getElementById("paymentHeading").textContent = "نتیجه پرداخت قابل تأیید نیست";
    document.getElementById("paymentDescription").textContent = "تا زمانی که سرور پرداخت را تأیید نکند، سبد خرید شما پاک نمی‌شود.";
    state.hidden = false;
    state.classList.add("error");
    state.textContent = message;
  }
});

function clearPurchasedCart() {
  localStorage.removeItem("order");
  localStorage.removeItem("total");

  const storedUser = localStorage.getItem("user");
  if (!storedUser) return;

  try {
    const user = JSON.parse(storedUser);
    if (!user || typeof user !== "object" || Array.isArray(user)) return;
    user.quantity = 0;
    localStorage.setItem("user", JSON.stringify(user));
  } catch {
    return;
  }
}

function formatMoney(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "نامشخص";
  return new Intl.NumberFormat("fa-IR").format(amount) + " تومان";
}

function startRedirectCountdown() {
  const counter = document.getElementById("countdown");
  let remaining = 3;
  const timer = window.setInterval(() => {
    remaining -= 1;
    counter.textContent = new Intl.NumberFormat("fa-IR").format(Math.max(remaining, 0));
    if (remaining <= 0) {
      window.clearInterval(timer);
      window.location.replace("index.html");
    }
  }, 1000);
}
