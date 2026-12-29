import { onPageReady } from "./spa-lifecycle.js";
import { authFetch } from "./authFetch.js";
import { createProduct, createProductAdmin } from "./cart.js";
import { clearCart } from "./cart-storage.js";
onPageReady("home", () => {
  const productsGrid = document.getElementById("productsGrid");
  if (!productsGrid) return;

  if (productsGrid.children.length === 0) {
    const loading = document.createElement("div");
    loading.id = "loading";
    loading.className = "loading";
    loading.textContent = "در حال بارگذاری...";
    productsGrid.appendChild(loading);
  }

  const payment = new URLSearchParams(window.location.search).get("payment");
  if (payment === "success") {
    clearCart();
    window.history.replaceState({}, "", window.location.pathname);
  } else if (payment === "failed") {
    alert("پرداخت ناموفق بود یا توسط درگاه تأیید نشد.");
    window.history.replaceState({}, "", window.location.pathname);
  }

  const closeLoginBtn = document.getElementById("closeLogin");
  const closeRegisterBtn = document.getElementById("closeReg");
  const loginPassword = document.getElementById("loginPass");
  const registerPassword = document.getElementById("regPass");

  loginPassword?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("doLogin")?.click();
    }
  });

  registerPassword?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("doRegister")?.click();
    }
  });

  closeLoginBtn?.addEventListener("click", () => {
    document.getElementById("loginModal")?.classList.add("hidden");
    document.getElementById("loginEmail").value = "";
    loginPassword.value = "";
    clearFieldError("loginPass", "loginPassError");
  });

  closeRegisterBtn?.addEventListener("click", () => {
    document.getElementById("registerModal")?.classList.add("hidden");
    document.getElementById("regName").value = "";
    document.getElementById("regEmail").value = "";
    registerPassword.value = "";
    clearFieldError("regPass", "regPassError");
  });

  if (!window.__homeAuthNavigationBound) {
    window.addEventListener("spa:open-auth", (event) => {
      if (window.__spaCurrentPage !== "home") return;
      if (event.detail?.view === "register") signUp();
      else login();
    });
    window.__homeAuthNavigationBound = true;
  }

  main();
});
function updateHeaderAuthState() {
  window.dispatchEvent(new Event("authStateChanged"));
}

let catalogLoadSequence = 0;

function renderCatalogState(message, type = "empty", retry = false) {
  const productsGrid = document.getElementById("productsGrid");
  if (!productsGrid) return;

  const state = document.createElement("section");
  state.className = `catalog-state catalog-state--${type}`;
  state.setAttribute("role", type === "error" ? "alert" : "status");

  const text = document.createElement("p");
  text.textContent = message;
  state.appendChild(text);

  if (retry) {
    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "catalog-retry-btn";
    retryButton.textContent = "تلاش دوباره";
    retryButton.addEventListener("click", () => {
      let currentUser = null;
      try {
        currentUser = JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        currentUser = null;
      }
      loadProducts(currentUser);
    });
    state.appendChild(retryButton);
  }

  productsGrid.replaceChildren(state);
}

async function loadProducts(user) {
  const productsGrid = document.getElementById("productsGrid");
  if (!productsGrid) return;

  const requestId = ++catalogLoadSequence;
  productsGrid.setAttribute("aria-busy", "true");
  renderCatalogState("در حال بارگذاری محصولات...", "loading");

  try {
    const response = await authFetch("http://127.0.0.1:8080/product/products", {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("دریافت محصولات ناموفق بود.");
    }

    const products = await response.json();
    if (requestId !== catalogLoadSequence) return;
    if (!Array.isArray(products)) {
      throw new Error("پاسخ سرور برای فهرست محصولات معتبر نیست.");
    }

    const availableProducts = products.filter(
      (product) => product && typeof product === "object"
    );

    productsGrid.replaceChildren();

    if (availableProducts.length === 0) {
      renderCatalogState("در حال حاضر محصول فعالی برای نمایش وجود ندارد.", "empty");
      return;
    }

    availableProducts.forEach((product) => {
      if (user && user.role === "admin") {
        createProductAdmin(product);
      } else {
        createProduct(product);
      }
    });
  } catch (error) {
    if (requestId === catalogLoadSequence) {
      console.error("خطا در دریافت فهرست محصولات:", error);
      renderCatalogState(
        "دریافت محصولات با مشکل مواجه شد. اتصال اینترنت را بررسی و دوباره تلاش کنید.",
        "error",
        true
      );
    }
  } finally {
    if (requestId === catalogLoadSequence) {
      productsGrid.setAttribute("aria-busy", "false");
    }
  }
}

function main() {
  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    currentUser = null;
  }

  updateHeaderAuthState(currentUser);
  loadProducts(currentUser);
}
function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (!input || !error) return;
  error.textContent = message;
  error.classList.toggle("hidden", !message);
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearFieldError(inputId, errorId) {
  setFieldError(inputId, errorId, "");
}

function getPasswordValidationError(password) {
  if (!password) return "رمز عبور را وارد کنید.";
  if (password.length < 8) return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
  return "";
}

function getSignupPasswordError(data) {
  const validationError = Array.isArray(data.errors)
    ? data.errors.find((item) => item.path === "password" || item.param === "password")
    : null;
  if (validationError) return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
  return data.error && /password/i.test(data.error)
    ? "رمز عبور باید حداقل ۸ کاراکتر باشد."
    : "ثبت‌نام انجام نشد. لطفاً اطلاعات واردشده را بررسی کنید.";
}

function signUp() {
  document.getElementById("registerModal").classList.remove("hidden");
  const btnSignup = document.getElementById("doRegister");
  const passwordInput = document.getElementById("regPass");
  clearFieldError("regPass", "regPassError");

  passwordInput.oninput = () => {
    const password = passwordInput.value;
    if (!password) {
      clearFieldError("regPass", "regPassError");
      return;
    }
    setFieldError("regPass", "regPassError", getPasswordValidationError(password));
  };

  btnSignup.onclick = async () => {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = passwordInput.value;
    const passwordError = getPasswordValidationError(password);

    if (passwordError) {
      setFieldError("regPass", "regPassError", passwordError);
      passwordInput.focus();
      return;
    }

    clearFieldError("regPass", "regPassError");

    try {
      const response = await authFetch("http://127.0.0.1:8080/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();

      if (!response.ok || data.message !== "ok") {
        setFieldError("regPass", "regPassError", getSignupPasswordError(data));
        return;
      }

      document.getElementById("regName").value = "";
      document.getElementById("regEmail").value = "";
      passwordInput.value = "";
      passwordInput.setAttribute("aria-invalid", "false");
      clearFieldError("regPass", "regPassError");
      document.getElementById("registerModal").classList.add("hidden");
      document.getElementById("loginModal").classList.remove("hidden");
      login();
    } catch (error) {
      setFieldError("regPass", "regPassError", "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
    }
  };
}

function login() {
  document.getElementById("loginModal").classList.remove("hidden");
  const btnLogin = document.getElementById("doLogin");
  const passwordInput = document.getElementById("loginPass");
  clearFieldError("loginPass", "loginPassError");

  passwordInput.oninput = () => {
    if (passwordInput.value) clearFieldError("loginPass", "loginPassError");
  };

  btnLogin.onclick = async () => {
    const email = document.getElementById("loginEmail").value.trim();
    const password = passwordInput.value;

    if (!password) {
      setFieldError("loginPass", "loginPassError", "رمز عبور را وارد کنید.");
      passwordInput.focus();
      return;
    }

    clearFieldError("loginPass", "loginPassError");

    let data;
    try {
      const response = await authFetch("http://127.0.0.1:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      data = await response.json();

      if (!response.ok || data.message !== "ok") {
        setFieldError(
          "loginPass",
          "loginPassError",
          response.status === 401
            ? "ایمیل یا رمز عبور اشتباه است."
            : "ورود انجام نشد. اطلاعات واردشده را بررسی کنید.",
        );
        return;
      }
    } catch (error) {
      setFieldError("loginPass", "loginPassError", "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
      return;
    }

    document.getElementById("loginEmail").value = "";
    passwordInput.value = "";
    passwordInput.setAttribute("aria-invalid", "false");
    clearFieldError("loginPass", "loginPassError");
    document.getElementById("loginModal").classList.add("hidden");
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("token", JSON.stringify(data.token));
    updateHeaderAuthState(data.user);

    await loadProducts(data.user);
  };
}
function logOut() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  updateHeaderAuthState(null);
  loadProducts(null);
}
function passDashboard() {
  if (window.orderIds) {
    if (window.spaNavigate) window.spaNavigate(`dashboard.html?orderIds=${window.orderIds}`); else window.location.href = `dashboard.html?orderIds=${window.orderIds}`;
  } else {
    if (window.spaNavigate) window.spaNavigate(`dashboard.html`); else window.location.href = `dashboard.html`;
  }
}
