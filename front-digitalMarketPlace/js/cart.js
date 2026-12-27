import { authFetch } from "./authFetch.js";
import { renderPrice } from "./price-format.js";
let pendingProductDeletion = null;
let productDeletionInProgress = false;

function ensureProductDeleteModal() {
  const modal = document.getElementById("productDeleteModal");
  if (!modal || typeof modal.showModal !== "function") return null;

  if (modal.dataset.eventsBound !== "true") {
    const closeButton = modal.querySelector(".modal-close");
    const cancelButton = document.getElementById("productDeleteModalCancel");
    const confirmButton = document.getElementById("productDeleteModalConfirm");

    closeButton.addEventListener("click", closeProductDeleteModal);
    cancelButton.addEventListener("click", closeProductDeleteModal);
    confirmButton.addEventListener("click", confirmProductDeletion);

    modal.addEventListener("click", (event) => {
      if (event.target === modal && !productDeletionInProgress) {
        closeProductDeleteModal();
      }
    });

    modal.addEventListener("cancel", (event) => {
      if (productDeletionInProgress) {
        event.preventDefault();
      }
    });

    modal.addEventListener("close", () => {
      if (!productDeletionInProgress) pendingProductDeletion = null;
    });

    modal.dataset.eventsBound = "true";
  }

  return modal;
}

function openProductDeleteModal(product) {
  const modal = ensureProductDeleteModal();
  if (!modal) {
    alert("پنجره تأیید حذف در این صفحه در دسترس نیست. صفحه را دوباره بارگذاری کنید.");
    return;
  }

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

  if (!modal.open) modal.showModal();
}

function closeProductDeleteModal() {
  if (productDeletionInProgress) return;

  const modal = document.getElementById("productDeleteModal");
  pendingProductDeletion = null;
  if (modal?.open) modal.close();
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
    pendingProductDeletion = null;
    const modal = document.getElementById("productDeleteModal");
    if (modal?.open) modal.close();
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
  renderPrice(product_price, data.price, "price-display--card");
  buttonDetail.textContent = "جزِییات";
  buttonBuy.textContent = "افزودن به سبدخرید";
  buttonEdit.textContent = "ویرایش";
  buttonDelete.textContent = "حذف";
  buttonDelete.type = "button";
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
    let orders = [];
    try {
      const storedOrders = JSON.parse(localStorage.getItem("order") || "[]");
      orders = Array.isArray(storedOrders) ? storedOrders : [];
    } catch {
      orders = [];
    }

    const existingIndex = orders.findIndex(
      (item) => String(item.id) === String(data.id)
    );

    if (existingIndex !== -1) {
      const currentQuantity = Number(orders[existingIndex].quantity) || 1;
      orders[existingIndex].quantity = Math.max(1, currentQuantity) + 1;
    } else {
      orders.push({ ...data, quantity: 1 });
    }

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
  renderPrice(product_price, data.price, "price-display--card");
  buttonDetail.textContent = "جزِییات";
  buttonBuy.textContent = "افزودن به سبدخرید";
  buttonEdit.textContent = "ویرایش";
  buttonDelete.textContent = "حذف";
  buttonDelete.type = "button";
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
    let orders = [];
    try {
      const storedOrders = JSON.parse(localStorage.getItem("order") || "[]");
      orders = Array.isArray(storedOrders) ? storedOrders : [];
    } catch {
      orders = [];
    }

    const existingIndex = orders.findIndex(
      (item) => String(item.id) === String(data.id)
    );

    if (existingIndex !== -1) {
      const currentQuantity = Number(orders[existingIndex].quantity) || 1;
      orders[existingIndex].quantity = Math.max(1, currentQuantity) + 1;
    } else {
      orders.push({ ...data, quantity: 1 });
    }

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
  let orders = [];

  try {
    const storedOrders = JSON.parse(localStorage.getItem("order") || "[]");
    orders = Array.isArray(storedOrders) ? storedOrders : [];
  } catch {
    orders = [];
  }

  const quantity = orders.reduce((total, item) => {
    const itemQuantity = Number(item && item.quantity);
    return total + (
      Number.isSafeInteger(itemQuantity) && itemQuantity > 0
        ? itemQuantity
        : 1
    );
  }, 0);

  const count = document.getElementById("cartCount");
  if (count) {
    count.textContent = new Intl.NumberFormat("fa-IR").format(quantity);
  }

  window.dispatchEvent(new Event("cartUpdated"));
  return quantity;
}
