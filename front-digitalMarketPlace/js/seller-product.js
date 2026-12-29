import { onPageReady } from "./spa-lifecycle.js";
import { authFetch } from "./authFetch.js";
import { renderPrice, createPriceDisplay } from "./price-format.js";

let pendingDeleteProductId = null;
let sellerDeleteInProgress = false;
onPageReady("seller-product", () => {
  const btn_sales = document.getElementById("sales");
  const btn_wallet = document.getElementById("wallet");
  const btn_products = document.getElementById("products");
  setupDeleteModal();
  btn_products.addEventListener("click", () => {
    btn_products.classList.add("activee");
    btn_sales.classList.remove("activee");
    btn_wallet.classList.remove("activee");
    document.getElementById("productsTab").classList.remove("hidden");
    document.getElementById("salesTab").classList.add("hidden");
    document.getElementById("walletTab").classList.add("hidden");
  });
  btn_sales.addEventListener("click", () => {
    btn_products.classList.remove("activee");
    btn_sales.classList.add("activee");
    btn_wallet.classList.remove("activee");
    document.getElementById("productsTab").classList.add("hidden");
    document.getElementById("salesTab").classList.remove("hidden");
    document.getElementById("walletTab").classList.add("hidden");
    getSellerSales();
  });
  btn_wallet.addEventListener("click", () => {
    btn_products.classList.remove("activee");
    btn_sales.classList.remove("activee");
    btn_wallet.classList.add("activee");
    document.getElementById("productsTab").classList.add("hidden");
    document.getElementById("salesTab").classList.add("hidden");
    document.getElementById("walletTab").classList.remove("hidden");
    getbalanceUser();
  });
  getProductSeller();
});
function createProductSeller(products) {
  const productsgrid = document.getElementById("productsgrid");
  productsgrid.innerHTML = "";

  products.forEach((product) => {
    const productCard = document.createElement("div");
    const productInfo = document.createElement("div");
    const productPrice = document.createElement("div");
    const productStatus = document.createElement("div");
    const productActions = document.createElement("div");
    const title = document.createElement("h3");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    productCard.classList.add("product-cardd");
    productInfo.classList.add("product-infoo");
    productPrice.classList.add("product-pricee");
    productStatus.classList.add("product-statuss");
    productActions.classList.add("product-actionss");
    title.classList.add("product-titlee");
    editButton.classList.add("edit-btnn");
    deleteButton.classList.add("delete-btnn");

    if (product.status === "pending") {
      productStatus.classList.add("status-pending");
      productStatus.textContent = "در انتظار تایید";
    } else if (product.status === "inactive") {
      productStatus.classList.add("status-inactive");
      productStatus.textContent = "غیرفعال";
    } else if (product.status === "active") {
      productStatus.classList.add("status-active");
      productStatus.textContent = "فعال";
    }

    title.textContent = product.title;
    renderPrice(productPrice, product.price, "price-display--card");
    editButton.textContent = "✏️ ویرایش";
    deleteButton.textContent = "🗑️ حذف";
    editButton.type = "button";
    deleteButton.type = "button";

    editButton.addEventListener("click", () => {
      if (window.spaNavigate) window.spaNavigate(`edit-product.html?id=${encodeURIComponent(product.id)}&seller=true`); else window.location.href = `edit-product.html?id=${encodeURIComponent(product.id)}&seller=true`;
    });

    deleteButton.addEventListener("click", () => {
      openDeleteModal(product);
    });

    productInfo.appendChild(title);
    productInfo.appendChild(productPrice);
    productInfo.appendChild(productStatus);
    productCard.appendChild(productInfo);
    productActions.appendChild(editButton);
    productActions.appendChild(deleteButton);
    productCard.appendChild(productActions);
    productsgrid.appendChild(productCard);
  });
}

function setupDeleteModal() {
  const modal = document.getElementById("deleteModal");
  const closeButton = document.getElementById("closeModalBtn");
  const cancelButton = document.getElementById("cancelDeleteBtn");
  const confirmButton = document.getElementById("confirmDeleteBtn");

  closeButton.addEventListener("click", closeDeleteModal);
  cancelButton.addEventListener("click", closeDeleteModal);
  confirmButton.addEventListener("click", confirmDeleteProduct);

  modal.addEventListener("click", (event) => {
    if (event.target === modal && !sellerDeleteInProgress) closeDeleteModal();
  });

  modal.addEventListener("cancel", (event) => {
    if (sellerDeleteInProgress) event.preventDefault();
  });
}

function openDeleteModal(product) {
  const modal = document.getElementById("deleteModal");
  pendingDeleteProductId = product.id;
  sellerDeleteInProgress = false;
  document.getElementById("deleteProductTitle").textContent = product.title;
  document.getElementById("deleteModalError").textContent = "";

  const confirmButton = document.getElementById("confirmDeleteBtn");
  confirmButton.disabled = false;
  confirmButton.textContent = "بله، حذف شود";
  document.getElementById("cancelDeleteBtn").disabled = false;
  document.getElementById("closeModalBtn").disabled = false;

  if (!modal.open) modal.showModal();
}

function closeDeleteModal() {
  if (sellerDeleteInProgress) return;

  const modal = document.getElementById("deleteModal");
  pendingDeleteProductId = null;
  if (modal.open) modal.close();
}

async function confirmDeleteProduct() {
  if (pendingDeleteProductId === null || sellerDeleteInProgress) return;

  sellerDeleteInProgress = true;
  const productId = pendingDeleteProductId;
  const modal = document.getElementById("deleteModal");
  const confirmButton = document.getElementById("confirmDeleteBtn");
  const cancelButton = document.getElementById("cancelDeleteBtn");
  const closeButton = document.getElementById("closeModalBtn");
  const errorMessage = document.getElementById("deleteModalError");

  confirmButton.disabled = true;
  cancelButton.disabled = true;
  closeButton.disabled = true;
  confirmButton.textContent = "در حال حذف...";
  errorMessage.textContent = "";

  try {
    const response = await authFetch(`http://127.0.0.1:8080/product/delete-product/${encodeURIComponent(productId)}`, {
      method: "DELETE",
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.message !== "ok") {
      throw new Error(data.message || "حذف محصول انجام نشد. دوباره تلاش کنید.");
    }

    sellerDeleteInProgress = false;
    pendingDeleteProductId = null;
    if (modal.open) modal.close();
    getProductSeller();
  } catch (error) {
    errorMessage.textContent = error.message || "خطایی هنگام حذف محصول رخ داد.";
    sellerDeleteInProgress = false;
    confirmButton.disabled = false;
    cancelButton.disabled = false;
    closeButton.disabled = false;
    confirmButton.textContent = "بله، حذف شود";
  }
}

function getProductSeller() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = JSON.parse(localStorage.getItem("token"));
  authFetch("http://127.0.0.1:8080/product/sellerProduct", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user,
      token,
    }),
  })
    .then((res) => res.json())
    .then((products) => {
      document.getElementById("productsgrid").innerHTML = "";
      createProductSeller(products);
    });
}
function createSellerSales(products) {
  // <div class="sale-itemm">
  //   <div class="sale-infoo">
  //     <strong>قالب حرفه‌ای وب‌سایت</strong>
  //     <span>تاریخ: ۱۴۰۲/۰۱/۱۵</span>
  //     <span>مبلغ: 120,000 تومان</span>
  //     <span>خریدار: علی رضایی</span>
  //   </div>
  //   <div class="sale-statuss">پرداخت شده</div>
  // </div>
  const sales_list = document.getElementById("sales-listt");
  const user = JSON.parse(localStorage.getItem("user"));
  products.forEach((product) => {
    const div_sale_item = document.createElement("div");
    const div_sale_info = document.createElement("div");
    const div_sale_status = document.createElement("div");
    const strong = document.createElement("strong");
    const span_date = document.createElement("span");
    const span_price = document.createElement("div");
    const span_seller = document.createElement("span");
    //Add class
    div_sale_item.classList.add("sale-itemm");
    div_sale_info.classList.add("sale-infoo");
    div_sale_status.classList.add("sale-statuss");
    //Add value
    strong.textContent = product.product.title;
    span_date.textContent = "تاریخ: " + product.createdAt.split("-")[0];
    span_price.classList.add("seller-sale-price");
    const price_label = document.createElement("span");
    price_label.textContent = "مبلغ:";
    span_price.append(price_label, createPriceDisplay(product.product.price, "price-display--compact"));
    span_seller.textContent = "خریدار:" + product.buyer.name;
    div_sale_status.textContent = product.status;
    //Add id
    div_sale_item.setAttribute("prodFor", product.buyer.id);
    //Append Child
    div_sale_info.appendChild(strong);
    div_sale_info.appendChild(span_date);
    div_sale_info.appendChild(span_price);
    div_sale_info.appendChild(span_seller);
    div_sale_item.appendChild(div_sale_info);
    div_sale_item.appendChild(div_sale_status);
    sales_list.appendChild(div_sale_item);
  });
}
function getSellerSales() {
  const token = JSON.parse(localStorage.getItem("token"));
  authFetch("http://127.0.0.1:8080/product/seller-sales", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      const sales_list = document.getElementById("sales-listt");
      sales_list.innerHTML = "";
      createSellerSales(data);
    });
}
function getbalanceUser() {
  const token = JSON.parse(localStorage.getItem("token"));
  authFetch("http://127.0.0.1:8080/product/user-balance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token,
    }),
  })
    .then((res) => res.json())
    .then((balance) => {
      const balance_user = document.getElementById("balance-amountt");
      renderPrice(balance_user, balance, "price-display--balance");
    });
}
