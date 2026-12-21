import { authFetch } from "./authFetch.js";
import { formatPrice } from "./price-format.js";

let pendingDeleteProduct = null;
let adminDeleteInProgress = false;
document.addEventListener("DOMContentLoaded", () => {
  setupDeleteModal();
  const pending_btn = document.getElementById("pending-btn");
  const all_product_btn = document.getElementById("all-product");
  const all_user_btn = document.getElementById("all-user");
  const pendingTab = document.getElementById("pendingTab");
  const allTab = document.getElementById("allTab");
  const usersTab = document.getElementById("usersTab");
  pending_btn.addEventListener("click", () => {
    pending_btn.classList.add("active");
    all_product_btn.classList.remove("active");
    all_user_btn.classList.remove("active");

    pendingTab.classList.remove("hidden");
    allTab.classList.add("hidden");
    usersTab.classList.add("hidden");
  });
  all_user_btn.addEventListener("click", () => {
    pending_btn.classList.remove("active");
    all_product_btn.classList.remove("active");
    all_user_btn.classList.add("active");

    pendingTab.classList.add("hidden");
    allTab.classList.add("hidden");
    usersTab.classList.remove("hidden");
    getAllUsers();
  });
  all_product_btn.addEventListener("click", () => {
    pending_btn.classList.remove("active");
    all_product_btn.classList.add("active");
    all_user_btn.classList.remove("active");

    pendingTab.classList.add("hidden");
    allTab.classList.remove("hidden");
    usersTab.classList.add("hidden");
    allproducts();
  });
  pendingTab.classList.forEach((clas) => {
    if (clas !== "hidden") {
      authFetch("http://127.0.0.1:8080/product/adminProduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
        .then((res) => res.json())
        .then((data) => {
          createProductAdmin(data);
        });
    }
  });
});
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
  const pendingProducts = document.getElementById("pendingProducts");
  products.forEach((product) => {
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const span = document.createElement("span");
    const priceContainer = document.createElement("div");
    const priceValue = document.createElement("span");
    const priceUnit = document.createElement("span");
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
    priceContainer.classList.add("pending-product-price");
    priceValue.classList.add("pending-product-price-value");
    priceUnit.classList.add("pending-product-price-unit");
    const formattedPrice = formatPrice(product.price);
    priceValue.textContent = formattedPrice.endsWith(" تومان")
      ? formattedPrice.slice(0, -" تومان".length)
      : formattedPrice;
    priceUnit.textContent = "تومان";
    priceContainer.append(priceValue, priceUnit);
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
            pendingProducts.innerHTML = "";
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
    div.appendChild(priceContainer);
    select.appendChild(option1);
    select.appendChild(option2);
    select.appendChild(option3);
    div.appendChild(select);
    div.appendChild(button_detail);
    div.appendChild(button_save);
    pendingProducts.appendChild(div);
  });
}
function allproducts() {
  authFetch("http://127.0.0.1:8080/product/getAllProductAdmin", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((data) => {
      createAllProducts(data);
    });
}
function createAllProducts(products) {
  //   <div class="product-card">
  //     <div class="product-title">test2</div>
  //     <div class="product-price">2000</div>
  //     <div class="product-status status-active">فعال</div>
  //     <div class="product-seller">فروشنده: amirhosein </div>
  //     <div class="product-actions">
  //       <button>edit</button>
  //       <button>delete</button>
  //       <button>inactive</button>
  //     </div>
  //   </div>
  const allProducts = document.getElementById("allProducts");
  allProducts.innerHTML = "";
  products.forEach((product) => {
    const div_product_card = document.createElement("div");
    const div_product_title = document.createElement("div");
    const div_product_price = document.createElement("div");
    const product_status = document.createElement("div");
    const div_product_seller = document.createElement("div");
    const div_product_actions = document.createElement("div");
    const btn_edit = document.createElement("button");
    const btn_delete = document.createElement("button");
    const btn_inactive = document.createElement("button");
    //Add Id
    btn_inactive.setAttribute("prodId", product.id);
    btn_edit.setAttribute("prodId", product.id);
    btn_delete.setAttribute("prodId", product.id);
    //Add class
    div_product_card.classList.add("product-card");
    div_product_title.classList.add("product-title");
    div_product_price.classList.add("product-price");
    product_status.classList.add("product-status");
    if (product.status === "pending") {
      product_status.classList.add("status-pending");
    } else if (product.status === "active") {
      product_status.classList.add("status-active");
    } else if (product.status === "inactive") {
      product_status.classList.add("status-inactive");
    }
    div_product_seller.classList.add("product-seller");
    div_product_actions.classList.add("product-actions");
    //Add style
    div_product_card.style.marginBottom = "10px";
    //Add value
    div_product_title.textContent = product.title;
    div_product_price.textContent = product.price;
    product_status.textContent = product.status;
    div_product_seller.textContent = product.seller.email;
    btn_edit.textContent = "ویرایش";
    btn_delete.textContent = "حذف";
    btn_inactive.textContent = "غیرفعال کردن";
    //Add Event
    btn_inactive.addEventListener("click", () => {
      const prodId = btn_inactive.getAttribute("prodId");
      inactive(prodId);
    });
    btn_edit.addEventListener("click", () => {
      window.location.href = `edit-product.html?id=${product.id}`;
    });
    btn_delete.addEventListener("click", () => {
      openDeleteModal(product);
    });
    //Append child
    div_product_card.appendChild(div_product_title);
    div_product_card.appendChild(div_product_price);
    div_product_card.appendChild(product_status);
    div_product_card.appendChild(div_product_seller);
    div_product_actions.appendChild(btn_edit);
    div_product_actions.appendChild(btn_delete);
    div_product_actions.appendChild(btn_inactive);
    div_product_card.appendChild(div_product_actions);
    allProducts.appendChild(div_product_card);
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
    if (event.target === modal && !adminDeleteInProgress) closeDeleteModal();
  });

  modal.addEventListener("cancel", (event) => {
    if (adminDeleteInProgress) event.preventDefault();
  });
}

function openDeleteModal(product) {
  const modal = document.getElementById("deleteModal");
  pendingDeleteProduct = product;
  adminDeleteInProgress = false;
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
  if (adminDeleteInProgress) return;

  const modal = document.getElementById("deleteModal");
  pendingDeleteProduct = null;
  if (modal.open) modal.close();
}

async function confirmDeleteProduct() {
  if (!pendingDeleteProduct || adminDeleteInProgress) return;

  adminDeleteInProgress = true;
  const productId = pendingDeleteProduct.id;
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

    adminDeleteInProgress = false;
    pendingDeleteProduct = null;
    if (modal.open) modal.close();
    allproducts();
  } catch (error) {
    errorMessage.textContent = error.message || "خطایی هنگام حذف محصول رخ داد.";
    adminDeleteInProgress = false;
    confirmButton.disabled = false;
    cancelButton.disabled = false;
    closeButton.disabled = false;
    confirmButton.textContent = "بله، حذف شود";
  }
}

function allusers(users) {
  //   <table class="users-table">
  //     <thead>
  //       <tr>
  //         <th>نام</th>
  //         <th>ایمیل</th>
  //         <th>نقش</th>
  //         <th>تاریخ عضویت</th>
  //         <th>عملیات</th>
  //       </tr>
  //     </thead>
  //     <tbody>
  //       <tr>
  //         <td>amirhosein</td>
  //         <td>amirhosein@gmail.com</td>
  //         <td>
  //           <span class="role-badge role-user">user</span>
  //         </td>
  //         <td>1404/05/02</td>
  //         <td>
  //           <button class="edit-role-btn">تغییر نقش</button>
  //           <button class="delete-user-btn">حذف</button>
  //         </td>
  //       </tr>
  //     </tbody>
  //   </table>
  const table = document.createElement("table");
  const thaed = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const tr_head = document.createElement("tr");
  const th1 = document.createElement("th");
  const th2 = document.createElement("th");
  const th3 = document.createElement("th");
  const th4 = document.createElement("th");
  const th5 = document.createElement("th");
  //Add classs
  table.classList.add("users-table");
  //Add value
  th1.textContent = "نام";
  th2.textContent = "ایمیل";
  th3.textContent = "نقش";
  th4.textContent = "تاریخ عضویت";
  th5.textContent = "عملیات";
  //Append Child
  tr_head.appendChild(th1);
  tr_head.appendChild(th2);
  tr_head.appendChild(th3);
  tr_head.appendChild(th4);
  tr_head.appendChild(th5);
  thaed.appendChild(tr_head);
  table.appendChild(thaed);
  users.forEach((user) => {
    const tr_body = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    const td3 = document.createElement("td");
    const td4 = document.createElement("td");
    const td5 = document.createElement("td");
    const span = document.createElement("span");
    const btn_edit_role = document.createElement("button");
    const btn_delete_user = document.createElement("button");
    //Add class
    span.classList.add("role-badge");
    span.classList.add("role-user");
    btn_edit_role.classList.add("edit-role-btn");
    btn_delete_user.classList.add("delete-user-btn");
    //Add value
    td1.textContent = user.name;
    td2.textContent = user.email;
    span.textContent = user.role;
    td4.textContent = `${user.createdAt}`;
    btn_delete_user.textContent = "حذف";
    btn_edit_role.textContent = "ویرایش نقش";
    //Add ID
    btn_delete_user.id = user.id;
    btn_edit_role.id = "btnEditRole";
    btn_edit_role.setAttribute("userId", user.id);
    //Add style
    btn_edit_role.style.marginRight = "5px";
    //Add event
    btn_delete_user.addEventListener("click", () => {
      deleteUser(user.id);
    });
    btn_edit_role.addEventListener("click", () => {
      document.getElementById("roleModal").classList.remove("hidden");
      const btn_exit = document.getElementById("cancelRoleBtn");
      const btn_save = document.getElementById("saveRoleBtn");
      const userId = btn_edit_role.getAttribute("userid");
      btn_exit.addEventListener("click", () => {
        document.getElementById("roleModal").classList.add("hidden");
        document.getElementById("modalUserName").value = "";
      });
      btn_save.addEventListener("click", () => {
        editRoleUser(userId);
        document.getElementById("roleModal").classList.add("hidden");
        document.getElementById("modalUserName").value = "";
      });

      editgetUser(userId);
    });
    //Append Child
    td3.appendChild(span);
    td5.appendChild(btn_delete_user);
    td5.appendChild(btn_edit_role);
    tr_body.appendChild(td1);
    tr_body.appendChild(td2);
    tr_body.appendChild(td3);
    tr_body.appendChild(td4);
    tr_body.appendChild(td5);
    tbody.appendChild(tr_body);
  });
  table.appendChild(tbody);
  document.getElementById("usersList").innerHTML = "";
  document.getElementById("usersList").appendChild(table);
}
function getAllUsers() {
  authFetch("http://127.0.0.1:8080/user/users")
    .then((res) => res.json())
    .then((data) => {
      allusers(data);
    });
}
function deleteUser(user) {
  authFetch("http://127.0.0.1:8080/user/edit-role", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user: user,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.message === "ok") {
        document.getElementById("usersList").innerHTML = "";
        getAllUsers();
      }
    });
}
function editgetUser(userId) {
  const userName = document.getElementById("modalUserName");

  authFetch(`http://127.0.0.1:8080/user/getuser/${userId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((user) => {
      console.log(user);

      userName.textContent = user.name;
    });
}
function editRoleUser(userId) {
  const NewRole = document.getElementById("newRole").value;
  authFetch(`http://127.0.0.1:8080/user/edit-role/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role: NewRole,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.message === "ok") {
        getAllUsers();
      }
    });
}
function inactive(prodId) {
  authFetch(`http://127.0.0.1:8080/product/inactive/${prodId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.message === "ok") {
        allproducts();
      }
    });
}
