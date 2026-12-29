import { onPageReady } from "./spa-lifecycle.js";
import { authFetch } from "./authFetch.js";
import { renderPrice, createPriceDisplay } from "./price-format.js";
import { readCart, mergeGuestCartIntoCurrentUser } from "./cart-storage.js";

let paymentInProgress = false;

onPageReady("checkout", () => {
  renderCheckout();
  setupAuthenticationModal();

  if (!window.__checkoutGlobalListenerBound) {
    window.addEventListener("authStateChanged", renderCheckout);
    window.__checkoutGlobalListenerBound = true;
  }
  document.getElementById("finalPayBtn").addEventListener("click", handleFinalPayment);
});

function readStoredOrders() {
  return readCart();
}

function readStoredUser() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user && typeof user === "object" && !Array.isArray(user) ? user : null;
  } catch {
    return null;
  }
}

function readStoredToken() {
  const storedToken = localStorage.getItem("token");
  if (!storedToken) return "";

  try {
    const parsedToken = JSON.parse(storedToken);
    return typeof parsedToken === "string" ? parsedToken : "";
  } catch {
    return storedToken;
  }
}

function hasAuthenticatedSession() {
  const user = readStoredUser();
  const token = readStoredToken();
  return Boolean(user && user.id && token);
}

function renderCheckout() {
  const orders = readStoredOrders();
  const payableAmount = document.getElementById("payableAmount");
  const totalAmount = document.getElementById("totalAmount");
  const cartItemsList = document.getElementById("cartItemsList");
  const payButton = document.getElementById("finalPayBtn");

  cartItemsList.replaceChildren();

  if (orders.length === 0) {
    renderPrice(payableAmount, 0, "price-display--total");
    renderPrice(totalAmount, 0, "price-display--total");
    payButton.disabled = true;
    showCheckoutMessage("سبد خرید شما خالی است. ابتدا محصولی به سبد خرید اضافه کنید.", "error");
    return;
  }

  orders.forEach((item) => {
    const row = document.createElement("div");
    const title = document.createElement("span");
    const details = document.createElement("span");
    const unitPrice = createPriceDisplay(item.price, "price-display--compact");
    const quantity = Math.max(1, Number(item.quantity) || 1);

    row.classList.add("checkout-item-row");
    title.classList.add("item-name");
    details.classList.add("checkout-item-details");
    title.textContent = item.title || "محصول";
    details.textContent = `${new Intl.NumberFormat("fa-IR").format(quantity)} عدد`;
    row.append(title, details, unitPrice);
    cartItemsList.appendChild(row);
  });

  const total = calculateTotal(orders);
  localStorage.setItem("total", JSON.stringify(total));
  renderPrice(payableAmount, total, "price-display--total");
  renderPrice(totalAmount, total, "price-display--total");
  payButton.disabled = false;
}

function calculateTotal(orders) {
  return orders.reduce((total, item) => {
    const price = Number(item.price);
    const quantity = Math.max(1, Number(item.quantity) || 1);
    if (!Number.isFinite(price) || !Number.isFinite(quantity)) return total;
    return total + Math.round(price * quantity);
  }, 0);
}

function showCheckoutMessage(message, type = "info") {
  const messageElement = document.getElementById("checkoutMessage");
  messageElement.textContent = message;
  messageElement.className = `checkout-page-message checkout-page-message--${type}`;
}

function showAuthError(elementId, message) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.hidden = !message;
}

function showAuthNotice(message, type = "success") {
  const notice = document.getElementById("loginNotice");
  notice.textContent = message;
  notice.className = `checkout-auth-notice checkout-auth-notice--${type}`;
}

function openAuthenticationModal(view = "login", notice = "") {
  const modal = document.getElementById("loginModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  showAuthenticationView(view);

  if (notice) {
    showAuthNotice(notice, "info");
  } else {
    showAuthNotice("", "success");
  }

  if (view === "login") {
    document.getElementById("loginEmail").focus();
  } else {
    document.getElementById("registerName").focus();
  }
}

function closeAuthenticationModal() {
  const modal = document.getElementById("loginModal");
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("finalPayBtn").focus();
}

function showAuthenticationView(view) {
  const loginPanel = document.getElementById("checkoutLoginPanel");
  const registerPanel = document.getElementById("checkoutRegisterPanel");
  const isLogin = view === "login";

  loginPanel.classList.toggle("hidden", !isLogin);
  registerPanel.classList.toggle("hidden", isLogin);
  showAuthError("loginError", "");
  showAuthError("registerError", "");
}

function setFormBusy(button, busy, busyText, defaultText) {
  button.disabled = busy;
  button.textContent = busy ? busyText : defaultText;
}

function setupAuthenticationModal() {
  const loginForm = document.getElementById("checkoutLoginForm");
  const registerForm = document.getElementById("checkoutRegisterForm");
  const modal = document.getElementById("loginModal");

  document.getElementById("showRegisterLink").addEventListener("click", () => {
    document.getElementById("registerName").value = "";
    document.getElementById("registerEmail").value = document.getElementById("loginEmail").value.trim();
    document.getElementById("registerPassword").value = "";
    showAuthenticationView("register");
    document.getElementById("registerName").focus();
  });

  document.getElementById("showLoginLink").addEventListener("click", () => {
    document.getElementById("loginEmail").value = document.getElementById("registerEmail").value.trim();
    showAuthenticationView("login");
    showAuthNotice("اطلاعات ثبت‌نام را وارد کردید؟ حالا با حساب خود وارد شوید.", "info");
    document.getElementById("loginPass").focus();
  });

  document.getElementById("closeLogin").addEventListener("click", closeAuthenticationModal);
  document.getElementById("closeRegister").addEventListener("click", closeAuthenticationModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeAuthenticationModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeAuthenticationModal();
    }
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await submitLogin();
  });

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await submitRegistration();
  });
}

async function submitLogin() {
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPass");
  const button = document.getElementById("doLogin");
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  if (!password) {
    showAuthError("loginError", "رمز عبور را وارد کنید.");
    passwordInput.focus();
    return;
  }

  showAuthError("loginError", "");
  setFormBusy(button, true, "در حال ورود...", "ورود به حساب");

  try {
    const response = await authFetch("http://127.0.0.1:8080/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.message !== "ok" || !data.user || !data.token) {
      showAuthError(
        "loginError",
        response.status === 401
          ? "ایمیل یا رمز عبور اشتباه است."
          : "ورود انجام نشد. اطلاعات واردشده را بررسی کنید."
      );
      return;
    }

    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("token", JSON.stringify(data.token));
    mergeGuestCartIntoCurrentUser();
    passwordInput.value = "";
    closeAuthenticationModal();
    window.dispatchEvent(new Event("authStateChanged"));
    showCheckoutMessage("ورود با موفقیت انجام شد. اکنون برای ادامه، دوباره روی «پرداخت نهایی» بزنید.", "success");
  } catch (error) {
    showAuthError("loginError", "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
  } finally {
    setFormBusy(button, false, "در حال ورود...", "ورود به حساب");
  }
}

async function submitRegistration() {
  const nameInput = document.getElementById("registerName");
  const emailInput = document.getElementById("registerEmail");
  const passwordInput = document.getElementById("registerPassword");
  const button = document.getElementById("doRegister");
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name.length < 2) {
    showAuthError("registerError", "نام باید حداقل ۲ کاراکتر باشد.");
    nameInput.focus();
    return;
  }

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  if (password.length < 8) {
    showAuthError("registerError", "رمز عبور باید حداقل ۸ کاراکتر باشد.");
    passwordInput.focus();
    return;
  }

  showAuthError("registerError", "");
  setFormBusy(button, true, "در حال ثبت‌نام...", "ثبت‌نام");

  try {
    const response = await authFetch("http://127.0.0.1:8080/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.message !== "ok") {
      const message = response.status === 409
        ? "این ایمیل قبلاً ثبت‌نام شده است. وارد حساب خود شوید."
        : response.status === 422
          ? "اطلاعات ثبت‌نام معتبر نیست. نام، ایمیل و رمز عبور را بررسی کنید."
          : "ثبت‌نام انجام نشد. دوباره تلاش کنید.";
      showAuthError("registerError", message);
      return;
    }

    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPass").value = "";
    passwordInput.value = "";
    showAuthenticationView("login");
    showAuthNotice("ثبت‌نام با موفقیت انجام شد. اکنون با ایمیل و رمز عبور خود وارد شوید.", "success");
    document.getElementById("loginPass").focus();
  } catch (error) {
    showAuthError("registerError", "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
  } finally {
    setFormBusy(button, false, "در حال ثبت‌نام...", "ثبت‌نام");
  }
}

async function handleFinalPayment() {
  if (paymentInProgress) return;

  const orders = readStoredOrders();
  if (orders.length === 0) {
    showCheckoutMessage("سبد خرید شما خالی است. ابتدا محصولی به سبد خرید اضافه کنید.", "error");
    return;
  }

  if (!hasAuthenticatedSession()) {
    openAuthenticationModal("login", "برای پرداخت نهایی ابتدا وارد حساب کاربری خود شوید.");
    return;
  }

  const total = calculateTotal(orders);
  if (!Number.isSafeInteger(total) || total <= 0) {
    showCheckoutMessage("مبلغ سفارش معتبر نیست. سبد خرید را دوباره بررسی کنید.", "error");
    return;
  }

  const button = document.getElementById("finalPayBtn");
  paymentInProgress = true;
  button.disabled = true;
  const originalText = button.textContent;
  button.textContent = "در حال انتقال به درگاه...";

  try {
    localStorage.setItem("total", JSON.stringify(total));
    const response = await authFetch("http://127.0.0.1:8080/product/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orders, total }),
    });
    const data = await response.json().catch(() => ({}));

    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("authStateChanged"));
      openAuthenticationModal("login", "نشست ورود شما معتبر نیست. دوباره وارد حساب شوید.");
      return;
    }

    if (!response.ok || !data.url) {
      throw new Error(data.error || "شروع پرداخت ناموفق بود. دوباره تلاش کنید.");
    }

    window.location.href = data.url;
  } catch (error) {
    showCheckoutMessage(error.message || "خطا در اتصال به درگاه پرداخت.", "error");
  } finally {
    paymentInProgress = false;
    if (button.isConnected) {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
}
