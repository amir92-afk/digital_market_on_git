import { authFetch } from "./authFetch.js";
import { createProduct, createProductAdmin } from "./cart.js";
import { checkLoading, checkRoleforCreateproduct } from "./Services.js";
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("productsGrid").children.length == 0) {
    const productsGrid = document.getElementById("productsGrid");
    // <div class="loading">در حال بارگذاری...</div>
    productsGrid.innerHTML = "";
    const div = document.createElement("div");
    div.id = "loading";
    div.classList.add("loading");
    div.textContent = "در حال بارگذاری...";
    productsGrid.appendChild(div);
  }

  const urlparams = new URLSearchParams(window.location.search);
  const urlparams2 = new URLSearchParams(window.location.href);
  const orderIds = urlparams2.get("orderIds");
  const payment = urlparams.get("payment");
  if (payment === "success") {
    localStorage.removeItem("total");
    localStorage.removeItem("order");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user) {
      user.quantity = 0;
      localStorage.setItem("user", JSON.stringify(user));
    }
    const cartCount = document.getElementById("cartCount");
    if (cartCount) cartCount.textContent = "0";
    window.history.replaceState({}, "", window.location.pathname);
  } else if (payment === "failed") {
    alert("پرداخت ناموفق بود یا توسط درگاه تأیید نشد.");
    window.history.replaceState({}, "", window.location.pathname);
  }

  const loginBtn = document.getElementById("loginBtn");

  const registerBtn = document.getElementById("registerBtn");
  const logoutBtn = document.getElementById("logoutBtnnnn");
  const cartBtn = document.getElementById("cartBtn");
  const ticketBtn = document.getElementById("ticket");
  const closeLoginBtn = document.getElementById("closeLogin");
  const closeRegisterBtn = document.getElementById("closeReg");

  document.getElementById("loginPass").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("doLogin").click();
    }
  });

  document.getElementById("regPass").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("doRegister").click();
    }
  });

  closeLoginBtn.addEventListener("click", () => {
    document.getElementById("loginModal").classList.add("hidden");
    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPass").value = "";
    clearFieldError("loginPass", "loginPassError");
  });

  closeRegisterBtn.addEventListener("click", () => {
    document.getElementById("registerModal").classList.add("hidden");
    document.getElementById("regName").value = "";
    document.getElementById("regEmail").value = "";
    document.getElementById("regPass").value = "";
    clearFieldError("regPass", "regPassError");
  });

  main();
  document.getElementById("dashboard").addEventListener("click", (e) => {
    e.preventDefault();
    passDashboard();
  });
  registerBtn.addEventListener("click", () => {
    signUp();
  });
  loginBtn.addEventListener("click", () => {
    login();
  });
  logoutBtn.addEventListener("click", (e) => {
    document.getElementById("productsGrid").innerHTML = "";
    checkLoading();
    logOut();
  });
  cartBtn.addEventListener("click", () => {
    window.location.href = "cartOrder.html";
  });

  ticketBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (currentUser.role !== "admin") {
      window.location.href = "my-ticket.html";
    } else {
      window.location.href = "admin-ticket.html";
    }
  });

  if (window.location.hash === "#login") login();
  if (window.location.hash === "#register") signUp();
});
function getStoredCartQuantity() {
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

function updateHeaderAuthState(user) {
  const isLoggedIn = Boolean(user && localStorage.getItem("token"));
  document.getElementById("loginBtn").classList.toggle("hidden", isLoggedIn);
  document.getElementById("registerBtn").classList.toggle("hidden", isLoggedIn);
  document.getElementById("logoutBtnnnn").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("dashboard").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("ticket").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("cartBtn").classList.remove("hidden");
  document.getElementById("cartCount").textContent =
    new Intl.NumberFormat("fa-IR").format(getStoredCartQuantity());

  if (isLoggedIn) {
    checkRoleforCreateproduct(user);
  } else {
    document.getElementById("newProduct").classList.add("hidden");
  }
}

function main() {
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  updateHeaderAuthState(currentUser);
  if (currentUser && localStorage.getItem("token")) {
    authFetch("http://127.0.0.1:8080/product/products", { method: "GET" })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (currentUser !== null) {
          checkRoleforCreateproduct(currentUser);
          document.getElementById("loginBtn").classList.add("hidden");
          document.getElementById("registerBtn").classList.add("hidden");
          document.getElementById("logoutBtnnnn").classList.remove("hidden");
        } else {
          document.getElementById("loginBtn").classList.remove("hidden");
          document.getElementById("registerBtn").classList.remove("hidden");
          document.getElementById("logoutBtnnnn").classList.add("hidden");
        }
        if (data) {
          data.forEach((element) => {
            if (currentUser.role !== "admin") {
              createProduct(element);
            } else {
              createProductAdmin(element);
            }

            if (currentUser) {
              if (currentUser.quantity) {
                document.getElementById("cartCount").textContent =
                  currentUser.quantity;
              } else {
                document.getElementById("cartCount").textContent = 0;
              }
            }
          });
        } else {
          checkLoading();
        }
      });
  } else {
    document.getElementById("logoutBtnnnn").classList.add("hidden");
    document.getElementById("cartCount").textContent = 0;
  }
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

    try {
      const productsResponse = await authFetch("http://127.0.0.1:8080/product/products", {
        method: "GET",
      });
      const products = await productsResponse.json();
      document.getElementById("productsGrid").innerHTML = "";

      products.forEach((product) => {
        if (data.user.role !== "admin") {
          createProduct(product);
        } else {
          createProductAdmin(product);
        }
      });
    } catch (error) {
      checkLoading();
    }
  };
}
function logOut() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  updateHeaderAuthState(null);
}
function passDashboard() {
  if (window.orderIds) {
    window.location.href = `dashboard.html?orderIds=${window.orderIds}`;
  } else {
    window.location.href = `dashboard.html`;
  }
}
