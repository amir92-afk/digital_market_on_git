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
    const refId = urlparams.get("ref");
    // const orderIds = urlparams.get("orderIds");
    const status = "paid";
    const total = JSON.parse(localStorage.getItem("total"));
    const orders = JSON.parse(localStorage.getItem("order"));
    const user = JSON.parse(localStorage.getItem("user"));
    authFetch("http://127.0.0.1:8080/product/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orders: orders,
        orderIds: orderIds,
        status: status,
        total: total,
        userId: user.id,
        refId: refId,
      }),
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (data.message === "ok") {
          localStorage.removeItem("total");
          localStorage.removeItem("order");
          user.quantity = "0";
          localStorage.setItem("user", JSON.stringify(user));
          if (orderIds) {
            window.orderIds = orderIds;
          }
          document.getElementById("cartCount").textContent = user.quantity;
          window.history.replaceState({}, "", window.location.pathname);
        }
      });
  }

  const loginBtn = document.getElementById("loginBtn");

  const registerBtn = document.getElementById("registerBtn");
  const logoutBtn = document.getElementById("logoutBtnnnn");
  const cartBtn = document.getElementById("cartBtn");
  const ticketBtn = document.getElementById("ticket");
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
});
function main() {
  const currentUser = JSON.parse(localStorage.getItem("user"));
  if (currentUser) {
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
function signUp() {
  document.getElementById("registerModal").classList.remove("hidden");
  const btnSignup = document.getElementById("doRegister");

  btnSignup.addEventListener("click", () => {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPass").value;
    authFetch("http://127.0.0.1:8080/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password,
      }),
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (data.message !== "ok") {
          return new Error("invalid signup");
        }
        // const user = JSON.parse(localStorage.getItem("user"));
        // checkRoleforCreateproduct(user);
        document.getElementById("regName").value = "";
        document.getElementById("regEmail").value = "";
        document.getElementById("regPass").value = "";
        document.getElementById("registerModal").classList.add("hidden");
        document.getElementById("loginModal").classList.remove("hidden");
        login();
      });
  });
}
function login() {
  document.getElementById("loginModal").classList.remove("hidden");
  const btnLogin = document.getElementById("doLogin");
  btnLogin.addEventListener("click", () => {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPass").value;

    authFetch("http://127.0.0.1:8080/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (data.message === "ok") {
          document.getElementById("loginModal").classList.add("hidden");
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("token", JSON.stringify(data.token));
          document.getElementById("loginModal").classList.add("hidden");
          document.getElementById("loginBtn").classList.add("hidden");
          document.getElementById("registerBtn").classList.add("hidden");
          document.getElementById("logoutBtnnnn").classList.remove("hidden");
          checkRoleforCreateproduct(data.user);
          if (data.user.role !== "admin") {
            authFetch("http://127.0.0.1:8080/product/products", { method: "GET" })
              .then((res) => res.json())

              .then((data) => {
                document.getElementById("productsGrid").innerHTML = "";
                data.forEach((products) => {
                  createProduct(products);
                });
              });
          } else {
            authFetch("http://127.0.0.1:8080/product/products", { method: "GET" })
              .then((res) => res.json())

              .then((data) => {
                document.getElementById("productsGrid").innerHTML = "";
                data.forEach((products) => {
                  createProductAdmin(products);
                });
              });
          }
        }
      });
  });
}
function logOut() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  document.getElementById("registerBtn").classList.remove("hidden");
  document.getElementById("loginBtn").classList.remove("hidden");
  document.getElementById("logoutBtnnnn").classList.add("hidden");
  // const user = JSON.parse(localStorage.getItem("user"));
  // checkRoleforCreateproduct(user);
  document.getElementById("newProduct").classList.add("hidden");
}
function passDashboard() {
  if (window.orderIds) {
    window.location.href = `dashboard.html?orderIds=${window.orderIds}`;
  } else {
    window.location.href = `dashboard.html`;
  }
}
