document.addEventListener("DOMContentLoaded", ()=>{
    const pending_btn = document.getElementById("pending-btn");
    const all_product_btn = document.getElementById("all-product");
    const all_user_btn = document.getElementById("all-user");
    const pendingTab = document.getElementById("pendingTab");
    const allTab = document.getElementById("allTab");
    const usersTab = document.getElementById("usersTab");
    pending_btn.addEventListener("click", ()=>{
        pending_btn.classList.add("active");
        all_product_btn.classList.remove("active");
        all_user_btn.classList.remove("active");
        pendingTab.classList.remove("hidden");
        allTab.classList.add("hidden");
        usersTab.classList.add("hidden");
    });
    all_user_btn.addEventListener("click", ()=>{
        pending_btn.classList.remove("active");
        all_product_btn.classList.remove("active");
        all_user_btn.classList.add("active");
        pendingTab.classList.add("hidden");
        allTab.classList.add("hidden");
        usersTab.classList.remove("hidden");
        getAllUsers();
    });
    all_product_btn.addEventListener("click", ()=>{
        pending_btn.classList.remove("active");
        all_product_btn.classList.add("active");
        all_user_btn.classList.remove("active");
        pendingTab.classList.add("hidden");
        allTab.classList.remove("hidden");
        usersTab.classList.add("hidden");
        allproducts();
    });
    pendingTab.classList.forEach((clas)=>{
        if (clas !== "hidden") fetch("http://127.0.0.1:8080/product/adminProduct", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        }).then((res)=>res.json()).then((data)=>{
            createProductAdmin(data);
        });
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
    products.forEach((product)=>{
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
        h3.textConten = products.title;
        span.textContent = product.seller.email;
        p.textContent = product.price;
        option1.textContent = "\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F";
        option2.textContent = "inactive";
        option3.textContent = "active";
        option2.value = "inactive";
        option3.value = "active";
        // ENUM('active', 'inactive', 'pending')
        button_detail.textContent = "\u062C\u0632\u0626\u06CC\u0627\u062A";
        button_save.textContent = "\u062B\u0628\u062A";
        //Add Event
        button_save.addEventListener("click", ()=>{
            // button_save.parentElement.getAttribute("id")
            // console.log(select.value);
            fetch(`http://127.0.0.1:8080/product/updateStatusAdmin`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: button_save.parentElement.getAttribute("id"),
                    status: select.value
                })
            }).then((res)=>res.json()).then((data)=>{
                if (data.message === "ok") {
                    pendingProducts.innerHTML = "";
                    const user = JSON.parse(localStorage.getItem("user"));
                    fetch(`http://127.0.0.1:8080/product/adminProduct`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            user: user
                        })
                    }).then((res)=>res.json()).then((data)=>{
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
        pendingProducts.appendChild(div);
    });
}
function allproducts() {
    fetch("http://127.0.0.1:8080/product/getAllProductAdmin", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((data)=>{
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
    products.forEach((product)=>{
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
        if (product.status === "pending") product_status.classList.add("status-pending");
        else if (product.status === "active") product_status.classList.add("status-active");
        else if (product.status === "inactive") product_status.classList.add("status-inactive");
        div_product_seller.classList.add("product-seller");
        div_product_actions.classList.add("product-actions");
        //Add style
        div_product_card.style.marginBottom = "10px";
        //Add value
        div_product_title.textContent = product.title;
        div_product_price.textContent = product.price;
        product_status.textContent = product.status;
        div_product_seller.textContent = product.seller.email;
        btn_edit.textContent = "\u0648\u06CC\u0631\u0627\u06CC\u0634";
        btn_delete.textContent = "\u062D\u0630\u0641";
        btn_inactive.textContent = "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u06A9\u0631\u062F\u0646";
        //Add Event
        btn_inactive.addEventListener("click", ()=>{
            const prodId = btn_inactive.getAttribute("prodId");
            inactive(prodId);
        });
        btn_edit.addEventListener("click", ()=>{
            window.location.href = `edit-product.html?id=${product.id}`;
        });
        btn_delete.addEventListener("click", ()=>{
            fetch(`http://127.0.0.1:8080/product/delete-product/${product.id}`).then((res)=>{
                return res.json();
            }).then((data)=>{
                if (data.message === "ok") // allProducts();
                fetch("http://127.0.0.1:8080/product/getAllProductAdmin", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }).then((res)=>res.json()).then((data)=>{
                    allProducts.innerHTML = "";
                    createAllProducts(data);
                });
            });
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
    th1.textContent = "\u0646\u0627\u0645";
    th2.textContent = "\u0627\u06CC\u0645\u06CC\u0644";
    th3.textContent = "\u0646\u0642\u0634";
    th4.textContent = "\u062A\u0627\u0631\u06CC\u062E \u0639\u0636\u0648\u06CC\u062A";
    th5.textContent = "\u0639\u0645\u0644\u06CC\u0627\u062A";
    //Append Child
    tr_head.appendChild(th1);
    tr_head.appendChild(th2);
    tr_head.appendChild(th3);
    tr_head.appendChild(th4);
    tr_head.appendChild(th5);
    thaed.appendChild(tr_head);
    table.appendChild(thaed);
    users.forEach((user)=>{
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
        btn_delete_user.textContent = "\u062D\u0630\u0641";
        btn_edit_role.textContent = "\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0646\u0642\u0634";
        //Add ID
        btn_delete_user.id = user.id;
        btn_edit_role.id = "btnEditRole";
        btn_edit_role.setAttribute("userId", user.id);
        //Add style
        btn_edit_role.style.marginRight = "5px";
        //Add event
        btn_delete_user.addEventListener("click", ()=>{
            deleteUser(btn_edit_role.getAttribute("id"));
        });
        btn_edit_role.addEventListener("click", ()=>{
            document.getElementById("roleModal").classList.remove("hidden");
            const btn_exit = document.getElementById("cancelRoleBtn");
            const btn_save = document.getElementById("saveRoleBtn");
            const userId = btn_edit_role.getAttribute("userid");
            btn_exit.addEventListener("click", ()=>{
                document.getElementById("roleModal").classList.add("hidden");
                document.getElementById("modalUserName").value = "";
            });
            btn_save.addEventListener("click", ()=>{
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
    fetch("http://127.0.0.1:8080/user/users").then((res)=>res.json()).then((data)=>{
        allusers(data);
    });
}
function deleteUser(user) {
    fetch("http://127.0.0.1:8080/user/edit-role", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user: user
        })
    }).then((res)=>res.json()).then((data)=>{
        if (data.message === "ok") {
            document.getElementById("usersList").innerHTML = "";
            getAllUsers();
        }
    });
}
function editgetUser(userId) {
    const userName = document.getElementById("modalUserName");
    fetch(`http://127.0.0.1:8080/user/getuser/${userId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((user)=>{
        console.log(user);
        userName.textContent = user.name;
    });
}
function editRoleUser(userId) {
    const NewRole = document.getElementById("newRole").value;
    fetch(`http://127.0.0.1:8080/user/edit-role/${userId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            role: NewRole
        })
    }).then((res)=>res.json()).then((data)=>{
        if (data.message === "ok") getAllUsers();
    });
}
function inactive(prodId) {
    fetch(`http://127.0.0.1:8080/product/inactive/${prodId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((data)=>{
        if (data.message === "ok") allproducts();
    });
}

//# sourceMappingURL=admin-product.36d4f4bc.js.map
