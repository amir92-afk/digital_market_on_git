import { authFetch } from "./authFetch.js";
import { formatPrice } from "./price-format.js";
const user = JSON.parse(localStorage.getItem("user"));

let pendingProductDeletion = null;
let productDeletionInProgress = false;

function ensureProductDeleteModal() {
  let modal = document.getElementById("productDeleteModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "productDeleteModal";
  modal.className = "modal-overlay hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "productDeleteModalTitle");

  const container = document.createElement("div");
  container.className = "modal-container";

  const header = document.createElement("div");
  header.className = "modal-header";

  const heading = document.createElement("h3");
  heading.id = "productDeleteModalTitle";
  heading.textContent = "🗑️ حذف محصول";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "modal-close";
  closeButton.setAttribute("aria-label", "بستن");
  closeButton.textContent = "×";

  const body = document.createElement("div");
  body.className = "modal-body";

  const question = document.createElement("p");
  question.append("آیا از حذف محصول ");
  const productTitle = document.createElement("strong");
  productTitle.id = "productDeleteModalName";
  question.append(productTitle, " مطمئن هستید؟");

  const warning = document.createElement("p");
  warning.className = "warning-text";
  warning.textContent = "این عمل غیرقابل بازگشت است.";

  const error = document.createElement("p");
  error.id = "productDeleteModalError";
  error.className = "delete-modal-error";
  error.setAttribute("role", "alert");

  const footer = document.createElement("div");
  footer.className = "modal-footer";

  const confirmButton = document.createElement("button");
  confirmButton.type = "button";
  confirmButton.id = "productDeleteModalConfirm";
  confirmButton.className = "delete-confirm-btn";
  confirmButton.textContent = "بله، حذف شود";

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.id = "productDeleteModalCancel";
  cancelButton.className = "delete-cancel-btn";
  cancelButton.textContent = "انصراف";

  header.append(heading, closeButton);
  body.append(question, warning, error);
  footer.append(confirmButton, cancelButton);
  container.append(header, body, footer);
  modal.appendChild(container);
  document.body.appendChild(modal);

  closeButton.addEventListener("click", closeProductDeleteModal);
  cancelButton.addEventListener("click", closeProductDeleteModal);
  confirmButton.addEventListener("click", confirmProductDeletion);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProductDeleteModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeProductDeleteModal();
    }
  });

  return modal;
}

function openProductDeleteModal(product) {
  const modal = ensureProductDeleteModal();
  pendingProductDeletion = product;
  productDeletionInProgress = false;
  document.getElementById("productDeleteModalName").textContent = product.title;
  document.getElementById("productDeleteModalError").textContent = "";

  const confirmButton = document.getElementById("productDeleteModalConfirm");
  const cancelButton = document.getElementById("productDeleteModalCancel");
  const closeButton = modal.querySelector(".modal-close");
  confirmButton.disabled = false;
  confirmButton.textContent = "بله، حذف شود";
  cancelButton.disabled = false;
  closeButton.disabled = false;

  modal.classList.remove("hidden");
}

function closeProductDeleteModal() {
  if (productDeletionInProgress) return;

  const modal = document.getElementById("productDeleteModal");
  if (modal) modal.classList.add("hidden");
  pendingProductDeletion = null;
}

async function confirmProductDeletion() {
  if (!pendingProductDeletion || productDeletionInProgress) return;

  productDeletionInProgress = true;
  const productId = pendingProductDeletion.id;
  const confirmButton = document.getElementById("productDeleteModalConfirm");
  const cancelButton = document.getElementById("productDeleteModalCancel");
  const closeButton = document.querySelector("#productDeleteModal .modal-close");
  const error = document.getElementById("productDeleteModalError");

  confirmButton.disabled = true;
  cancelButton.disabled = true;
  closeButton.disabled = true;
  confirmButton.textContent = "در حال حذف...";
  error.textContent = "";

  try {
    const response = await authFetch(`http://127.0.0.1:8080/product/delete-product/${encodeURIComponent(productId)}`, {
      method: "DELETE",
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.message !== "ok") {
      throw new Error(result.message || "حذف محصول انجام نشد. دوباره تلاش کنید.");
    }

    productDeletionInProgress = false;
    document.getElementById("productDeleteModal").classList.add("hidden");
    pendingProductDeletion = null;
    await refreshHomepageProducts();
  } catch (deleteError) {
    error.textContent = deleteError.message || "خطایی هنگام حذف محصول رخ داد.";
    productDeletionInProgress = false;
    confirmButton.disabled = false;
    cancelButton.disabled = false;
    closeButton.disabled = false;
    confirmButton.textContent = "بله، حذف شود";
  }
}

async function refreshHomepageProducts() {
  const productsGrid = document.getElementById("productsGrid");
  if (!productsGrid) return;

  try {
    const response = await authFetch("http://127.0.0.1:8080/product/products", {
      method: "GET",
    });
    if (!response.ok) throw new Error("دریافت دوباره محصولات ناموفق بود.");

    const products = await response.json();
    productsGrid.innerHTML = "";

    const currentUser = JSON.parse(localStorage.getItem("user"));
    products.forEach((product) => {
      if (currentUser?.role === "admin") {
        createProductAdmin(product);
      } else {
        createProduct(product);
      }
    });
  } catch (error) {
    console.error("خطا در به‌روزرسانی فهرست محصولات:", error);
  }
}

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
    openProductDeleteModal(data);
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
    openProductDeleteModal(data);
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
