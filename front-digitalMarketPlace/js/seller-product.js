import { authFetch } from "./authFetch.js";
document.addEventListener("DOMContentLoaded", () => {
  const btn_sales = document.getElementById("sales");
  const btn_wallet = document.getElementById("wallet");
  const btn_products = document.getElementById("products");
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
  //   <div class="product-cardd">
  //     <div class="product-infoo">
  //       <h3 class="product-titlee">قالب حرفه‌ای وب‌سایت</h3>
  //       <div class="product-pricee">120,000 تومان</div>
  //       <div class="product-statuss status-pendingg">در انتظار تایید</div>
  //     </div>
  //     <div class="product-actionss">
  //       <button class="edit-btnn">✏️ ویرایش</button>
  //       <button class="delete-btnn">🗑️ حذف</button>
  //     </div>
  //   </div>
  const productsgrid = document.getElementById("productsgrid");
  products.forEach((product) => {
    //Create Element
    const div_product_cardd = document.createElement("div");
    const div_product_infoo = document.createElement("div");
    const div_product_pricee = document.createElement("div");
    const div_product_statuss = document.createElement("div");
    const div_product_actionss = document.createElement("div");
    const h3 = document.createElement("h3");
    const btn_Edit = document.createElement("button");
    const btn_Delete = document.createElement("button");
    //Add Class
    div_product_cardd.classList.add("product-cardd");
    div_product_infoo.classList.add("product-infoo");
    div_product_pricee.classList.add("product-pricee");
    div_product_statuss.classList.add("product-statuss");
    div_product_actionss.classList.add("product-actionss");
    h3.classList.add("product-titlee");
    btn_Edit.classList.add("edit-btnn");
    btn_Delete.classList.add("delete-btnn");
    if (product.status === "pending") {
      div_product_statuss.classList.add("status-pending");
      div_product_statuss.textContent = "در انتظار تایید";
    } else if (product.status === "inactive") {
      div_product_statuss.classList.add("status-inactive");
      div_product_statuss.textContent = "غیرفعال";
    } else if (product.status === "active") {
      div_product_statuss.classList.add("status-active");
      div_product_statuss.textContent = "فعال";
    }
    //Add value
    h3.textContent = product.title;
    div_product_pricee.textContent = "تومان" + product.price;
    btn_Edit.textContent = "✏️ ویرایش";
    btn_Delete.textContent = "🗑️ حذف";
    //Add ID
    btn_Edit.setAttribute("prodId", product.id);
    btn_Delete.setAttribute("prodId", product.id);
    //Add Event
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalDelete = document.getElementById("deleteModal");
    const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
    const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
    btn_Edit.addEventListener("click", () => {
      window.location.href = `edit-product.html?id=${product.id}&seller=true`;
    });
    btn_Delete.addEventListener("click", () => {
      modalDelete.classList.remove("hidden");
      confirmDeleteBtn.addEventListener("click", () => {
        authFetch(`http://127.0.0.1:8080/product/delete-product/${product.id}`, { method: "DELETE" })
          .then((res) => {
            return res.json();
          })
          .then((data) => {
            if (data.message === "ok") {
              getProductSeller();
              // console.log('ok');
            }
          });
      });
    });
    closeModalBtn.addEventListener("click", () => {
      modalDelete.classList.add("hidden");
    });
    cancelDeleteBtn.addEventListener("click", () => {
      modalDelete.classList.add("hidden");
    });
    //Append Child
    div_product_infoo.appendChild(h3);
    div_product_infoo.appendChild(div_product_pricee);
    div_product_infoo.appendChild(div_product_statuss);
    div_product_cardd.appendChild(div_product_infoo);
    div_product_actionss.appendChild(btn_Edit);
    div_product_actionss.appendChild(btn_Delete);
    div_product_cardd.appendChild(div_product_actionss);
    productsgrid.appendChild(div_product_cardd);
  });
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
    const span_price = document.createElement("span");
    const span_seller = document.createElement("span");
    //Add class
    div_sale_item.classList.add("sale-itemm");
    div_sale_info.classList.add("sale-infoo");
    div_sale_status.classList.add("sale-statuss");
    //Add value
    strong.textContent = product.product.title;
    span_date.textContent = "تاریخ: " + product.createdAt.split("-")[0];
    span_price.textContent = product.product.price;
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
      balance_user.textContent =balance.split('.')[0]+"تومان";
    });
}
