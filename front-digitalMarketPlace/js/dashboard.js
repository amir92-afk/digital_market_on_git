import { onPageReady } from "./spa-lifecycle.js";
import { authFetch } from "./authFetch.js";
import { renderPrice } from "./price-format.js";
onPageReady("dashboard", () => {
  const urlparams = new URLSearchParams(window.location.search);
  const btn_products = document.getElementById("products");
  const orderIds = urlparams.get("orderIds");
  const userName = JSON.parse(localStorage.getItem("user")) || [];
  if (orderIds) {
    const orIds = JSON.parse(localStorage.getItem(`${userName.id}`)) || [];
    if (orIds) {
      // orderIds.split(",").map((id) => orIds.push(id));
      const newIds = orderIds.split(",").map((id) => id.trim());
      newIds.forEach((id) => {
        if (!orIds.includes(id)) {
          orIds.push(id);
        }
      });
    }
    localStorage.setItem(`${userName.id}`, JSON.stringify(orIds));
  }
  btn_products.addEventListener("click", () => {
    if (userName.role === "seller") {
      document.getElementById("profile").classList.remove("active");
      document.getElementById("downloads").classList.remove("active");
      btn_products.classList.add("active");
      document.getElementById("downloadsTab").classList.add("hidden");
      document.getElementById("dashboard-products").classList.remove("hidden");
      authFetch(`http://127.0.0.1:8080/product/sellerProduct/${userName.id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })
        .then((res) => res.json())
        .then((data) => {
          if (window.spaNavigate) window.spaNavigate("seller-product.html"); else window.location.href = "seller-product.html";
          // document
          //   .getElementById("dashboard-products")
          //   .classList.remove("hidden");
          // createProductSeller(data);
        });
    }
    if (userName.role === "admin") {
      authFetch(`http://127.0.0.1:8080/product/adminProduct`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: userName,
        }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          if (window.spaNavigate) window.spaNavigate("admin-product.html"); else window.location.href = "admin-product.html";
          // createProductAdmin(data);
        });
    }
  });
  document.getElementById("userName").textContent = userName.name;
  document.getElementById("userEmail").textContent = userName.email;
  window.history.replaceState({}, "", window.location.pathname);
  const downloadsBtn = document.getElementById("downloads");
  const profile = document.getElementById("profile");
  downloadsBtn.addEventListener("click", () => {
    profile.classList.remove("active");
    downloadsBtn.classList.add("active");
    btn_products.classList.remove("active");
    document.getElementById("downloadsTab").classList.remove("hidden");
    document.getElementById("dashboard-products").classList.add("hidden");
    createOrder();
  });
  profile.addEventListener("click", () => {
    downloadsBtn.classList.remove("active");
    profile.classList.add("active");
    btn_products.classList.remove("active");
    document.getElementById("downloadsTab").classList.add("hidden");
    document.getElementById("dashboard-products").classList.add("hidden");
  });
});
function createOrder() {
  const items = document.getElementById("items");
  items.innerHTML = "";
  authFetch("http://127.0.0.1:8080/product/my-orders")
    .then(async (res) => {
      if (!res.ok) throw new Error("دریافت فهرست خریدها ناموفق بود");
      return res.json();
    })
    .then((orders) => {
      if (!Array.isArray(orders) || orders.length === 0) {
        items.textContent = "هنوز خرید تأییدشده‌ای ندارید.";
        return;
      }
      orders.forEach((order) => {
        if (!order.product) return;
        const product = order.product;
        const div = document.createElement("div");
        const info = document.createElement("div");
        const title = document.createElement("strong");
        const date = document.createElement("span");
        const size = document.createElement("span");
        const downloadBtn = document.createElement("button");
        div.classList.add("download-item");
        info.classList.add("download-info");
        downloadBtn.classList.add("download-btn");
        title.textContent = product.title;
        date.textContent = order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "";
        size.textContent = formatFileSize(Number(product.file_size) || 0);
        downloadBtn.textContent = "Download";
        downloadBtn.addEventListener("click", async () => {
          try {
            downloadBtn.disabled = true;
            const response = await authFetch("http://127.0.0.1:8080/product/dd/" + product.id);
            if (!response.ok) throw new Error("دانلود فایل مجاز نیست");
            const blob = await response.blob();
            const fileUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = fileUrl;
            link.download = product.title || "download";
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
          } catch (error) {
            alert(error.message || "خطا در دانلود فایل");
          } finally {
            downloadBtn.disabled = false;
          }
        });
        info.appendChild(title);
        info.appendChild(date);
        info.appendChild(size);
        div.appendChild(info);
        div.appendChild(downloadBtn);
        items.appendChild(div);
      });
    })
    .catch((error) => {
      items.textContent = error.message || "خطا در دریافت خریدها";
    });
}
function formatFileSize(bytes) {
  if (bytes === 0) return "0 بایت";
  const k = 1024;
  const sizes = ["بایت", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  // محاسبه اندازه با دو رقم اعشار (در صورت نیاز)
  let size = bytes / Math.pow(k, i);
  // حذف اعشار اضافی (حداکثر ۲ رقم)
  size = size.toFixed(2);
  // حذف .00 اگر بود
  if (size.endsWith(".00")) size = size.slice(0, -3);
  return size + " " + sizes[i];
}
function createProductSeller(products) {
  //   <div class="product-card10">
  //   <h3>کتاب جاوااسکریپت</h3>
  //   <p>85,000 تومان</p>
  //   <span>pending</span>
  //   <button>جزئیات</button>
  // </div>
  const dashboard_product = document.getElementById("dashboard-products");
  dashboard_product.innerHTML = "";
  products.forEach((product) => {
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const button = document.createElement("button");
    const span = document.createElement("span");
    //Add class
    div.classList.add("product-card10");
    div.style.marginBottom = "10px";
    //Add value
    h3.textContent = product.title;
    renderPrice(p, product.price, "price-display--card");
    button.textContent = "جزئیات";
    span.textContent = product.status;
    //Add event
    button.addEventListener("click", () => {
      if (window.spaNavigate) window.spaNavigate(`product.html?id=${product.id}`); else window.location.href = `product.html?id=${product.id}`;
    });
    //Append Child
    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(span);
    div.appendChild(button);
    dashboard_product.appendChild(div);
  });
}
function createProductAdmin(products) {
  // <div class="product-card10">
  //   <h3>کتاب جاوااسکریپت</h3>
  //   <span>amirhosein@gmail.com</span>
  //   <p>85,000 تومان</p>
  //   <select id="category" required>
  //     <option value="">انتخاب کنید</option>
  //     <option value="rejected">reject</option>
  //     <option value="accept">accept</option>
  //   </select>
  //   <button>جزئیات</button>
  //   <button style="background: #3d8f5b">ثبت</button>
  // </div>
  const dashboard_products = document.getElementById("dashboard-products");
  products.forEach((product) => {
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const span = document.createElement("span");
    const p = document.createElement("p");
    const select = document.createElement("select");
    const option1 = document.createElement("option");
    const option2 = document.createElement("option");
    const option3 = document.createElement("option");
    const button_detail = document.createElement("button");
    const button_save = document.createElement("button");
    //Add class
    div.classList.add("product-card10");
    //Add style
    button_save.style.background = "#3d8f5b";
    div.style.marginBottom = "10px";
    //Add id
    select.id = "category";
    div.id = product.id;
    //Add value
    h3.textContent = product.title;
    span.textContent = product.seller.email;
    renderPrice(p, product.price, "price-display--card");
    option1.textContent = "انتخاب کنید";
    option2.textContent = "inactive";
    option3.textContent = "active";
    option2.value = "inactive";
    option3.value = "active";
    // ENUM('active', 'inactive', 'pending')
    button_detail.textContent = "جزئیات";
    button_save.textContent = "ثبت";
    //Add Event
    button_save.addEventListener("click", () => {
      // button_save.parentElement.getAttribute("id")
      // console.log(select.value);
      authFetch(`http://127.0.0.1:8080/product/updateStatusAdmin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: button_save.parentElement.getAttribute("id"),
          status: select.value,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.message === "ok") {
            dashboard_products.innerHTML = "";
            const user = JSON.parse(localStorage.getItem("user"));
            authFetch(`http://127.0.0.1:8080/product/adminProduct`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                user: user,
              }),
            })
              .then((res) => res.json())
              .then((data) => {
                createProductAdmin(data);
              });
          }
        });
    });
    //Append Child
    div.appendChild(h3);
    div.appendChild(span);
    div.appendChild(p);
    select.appendChild(option1);
    select.appendChild(option2);
    select.appendChild(option3);
    div.appendChild(select);
    div.appendChild(button_detail);
    div.appendChild(button_save);
    dashboard_products.appendChild(div);
  });
}
