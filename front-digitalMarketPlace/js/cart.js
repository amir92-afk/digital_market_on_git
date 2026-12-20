import { authFetch } from "./authFetch.js";
import { formatPrice } from "./price-format.js";
const user = JSON.parse(localStorage.getItem("user"));
export function createProduct(data) {
  const productsGrid = document.getElementById("productsGrid");
  const loading = productsGrid.querySelector(".loading");
  if (loading) {
    loading.remove();
  }
  //create Element
  const divproductsGrid = document.createElement("div");
  const product_card = document.createElement("div");
  const product_price = document.createElement("div");
  const h3 = document.createElement("h3");
  const p = document.createElement("p");
  const buttonDetail = document.createElement("button");
  const buttonEdit = document.createElement("button");
  const buttonDelete = document.createElement("button");
  const buttonBuy = document.createElement("button");
  // Add Id
  divproductsGrid.id = "productsGridd";
  buttonBuy.id = "buttonBuy";
  // Add Class
  buttonDetail.classList.add("buy-btn");
  buttonBuy.classList.add("pay-btn");
  buttonBuy.style.padding = "8px";
  buttonBuy.style.fontSize = "15px";
  buttonEdit.classList.add("edit-btn");
  buttonDelete.classList.add("delete-btn");
  divproductsGrid.classList.add("products-grid");
  product_card.classList.add("product-card");
  product_price.classList.add("product-price");
  h3.classList.add("product-title");
  p.classList.add("product-description");
  // Add Value
  h3.textContent = data.title;
  p.textContent = data.description;
  product_price.textContent = formatPrice(data.price);
  buttonDetail.textContent = "جزِییات";
  buttonBuy.textContent = "افزودن به سبدخرید";
  buttonEdit.textContent = "ویرایش";
  buttonDelete.textContent = "حذف";
  //Add Event
  buttonDetail.addEventListener("click", () => {
    window.location.href = `product.html?id=${data.id}`;
  });
  buttonEdit.addEventListener("click", () => {
    window.location.href = `edit-product.html?id=${data.id}`;
  });
  buttonDelete.addEventListener("click", () => {
    authFetch(`http://127.0.0.1:8080/product/delete-product/${data.id}`, { method: "DELETE" })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        if (data.message === "ok") {
          authFetch("http://127.0.0.1:8080/product/products")
            .then((res) => {
              return res.json();
            })
            .then((data) => {
              productsGrid.innerHTML = "";
              data.forEach((element) => {
                createProduct(element);
              });
            });
        }
      });
  });
  buttonBuy.addEventListener("click", () => {
    // 1. دریافت لیست فعلی سفارش‌ها (اگر خالی بود آرایه خالی)
    let orders = JSON.parse(localStorage.getItem("order")) || [];
    let quantity = 0;
    // 2. فرض کنید data همان محصولی است که می‌خواهید اضافه کنید
    //    (در کد خودتان حتماً باید data را داشته باشید)
    //    مثال: const data = { id: 5, title: "product", price: 10000 };

    // 3. بررسی وجود محصول با id یکسان
    const existingIndex = orders.findIndex((item) => item.id === data.id);

    if (existingIndex !== -1) {
      // اگر موجود بود: quantity را یک واحد افزایش بده
      orders[existingIndex].quantity += 1;
      // quantity += 1;
    } else {
      // اگر جدید بود: quantity اولیه 1 را به آن اضافه کن
      data.quantity = 1;
      orders.push(data);
    }

    // 4. ذخیره مجدد در localStorage
    localStorage.setItem("order", JSON.stringify(orders));

    updateCartCount();
  });
  // Append Child
  product_card.appendChild(h3);
  product_card.appendChild(p);
  product_card.appendChild(product_price);
  product_card.appendChild(buttonDetail);
  product_card.appendChild(buttonBuy);

  divproductsGrid.appendChild(product_card);
  productsGrid.appendChild(divproductsGrid);
}
export function createProductAdmin(data) {
  const productsGrid = document.getElementById("productsGrid");
  const loading = productsGrid.querySelector(".loading");
  if (loading) {
    loading.remove();
  }
  //create Element
  const divproductsGrid = document.createElement("div");
  const product_card = document.createElement("div");
  const product_price = document.createElement("div");
  const h3 = document.createElement("h3");
  const p = document.createElement("p");
  const buttonDetail = document.createElement("button");
  const buttonEdit = document.createElement("button");
  const buttonDelete = document.createElement("button");
  const buttonBuy = document.createElement("button");
  // Add Id
  divproductsGrid.id = "productsGridd";
  buttonBuy.id = "buttonBuy";
  // Add Class
  buttonDetail.classList.add("buy-btn");
  buttonBuy.classList.add("pay-btn");
  buttonBuy.style.padding = "8px";
  buttonBuy.style.fontSize = "15px";
  buttonEdit.classList.add("edit-btn");
  buttonDelete.classList.add("delete-btn");
  divproductsGrid.classList.add("products-grid");
  product_card.classList.add("product-card");
  product_price.classList.add("product-price");
  h3.classList.add("product-title");
  p.classList.add("product-description");
  // Add Value
  h3.textContent = data.title;
  p.textContent = data.description;
  product_price.textContent = formatPrice(data.price);
  buttonDetail.textContent = "جزِییات";
  buttonBuy.textContent = "افزودن به سبدخرید";
  buttonEdit.textContent = "ویرایش";
  buttonDelete.textContent = "حذف";
  //Add Event
  buttonDetail.addEventListener("click", () => {
    window.location.href = `product.html?id=${data.id}`;
  });
  buttonEdit.addEventListener("click", () => {
    window.location.href = `edit-product.html?id=${data.id}`;
  });
  buttonDelete.addEventListener("click", () => {
    authFetch(`http://127.0.0.1:8080/product/delete-product/${data.id}`, { method: "DELETE" })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        if (data.message === "ok") {
          authFetch("http://127.0.0.1:8080/product/products")
            .then((res) => {
              return res.json();
            })
            .then((data) => {
              productsGrid.innerHTML = "";
              data.forEach((element) => {
                createProduct(element);
              });
            });
        }
      });
  });
  buttonBuy.addEventListener("click", () => {
    // 1. دریافت لیست فعلی سفارش‌ها (اگر خالی بود آرایه خالی)
    let orders = JSON.parse(localStorage.getItem("order")) || [];
    let quantity = 0;
    // 2. فرض کنید data همان محصولی است که می‌خواهید اضافه کنید
    //    (در کد خودتان حتماً باید data را داشته باشید)
    //    مثال: const data = { id: 5, title: "product", price: 10000 };

    // 3. بررسی وجود محصول با id یکسان
    const existingIndex = orders.findIndex((item) => item.id === data.id);

    if (existingIndex !== -1) {
      // اگر موجود بود: quantity را یک واحد افزایش بده
      orders[existingIndex].quantity += 1;
      // quantity += 1;
    } else {
      // اگر جدید بود: quantity اولیه 1 را به آن اضافه کن
      data.quantity = 1;
      orders.push(data);
    }

    // 4. ذخیره مجدد در localStorage
    localStorage.setItem("order", JSON.stringify(orders));

    updateCartCount();
  });
  // Append Child
  product_card.appendChild(h3);
  product_card.appendChild(p);
  product_card.appendChild(product_price);
  product_card.appendChild(buttonDetail);
  product_card.appendChild(buttonBuy);


    product_card.appendChild(buttonEdit);
    product_card.appendChild(buttonDelete);


  divproductsGrid.appendChild(product_card);
  productsGrid.appendChild(divproductsGrid);
}
export function updateCartCount() {
  const count = document.getElementById("cartCount");
  count.textContent = parseInt(count.textContent) + 1;
  const u = JSON.parse(localStorage.getItem("user"));
  const user = { ...u, quantity: count.textContent };
  localStorage.setItem("user", JSON.stringify(user));
}
