document.addEventListener("DOMContentLoaded", ()=>{
    const btn_sales = document.getElementById("sales");
    const btn_wallet = document.getElementById("wallet");
    const btn_products = document.getElementById("products");
    btn_products.addEventListener("click", ()=>{
        btn_products.classList.add("activee");
        btn_sales.classList.remove("activee");
        btn_wallet.classList.remove("activee");
        document.getElementById("productsTab").classList.remove("hidden");
        document.getElementById("salesTab").classList.add("hidden");
        document.getElementById("walletTab").classList.add("hidden");
    });
    btn_sales.addEventListener("click", ()=>{
        btn_products.classList.remove("activee");
        btn_sales.classList.add("activee");
        btn_wallet.classList.remove("activee");
        document.getElementById("productsTab").classList.add("hidden");
        document.getElementById("salesTab").classList.remove("hidden");
        document.getElementById("walletTab").classList.add("hidden");
    });
    btn_wallet.addEventListener("click", ()=>{
        btn_products.classList.remove("activee");
        btn_sales.classList.remove("activee");
        btn_wallet.classList.add("activee");
        document.getElementById("productsTab").classList.add("hidden");
        document.getElementById("salesTab").classList.add("hidden");
        document.getElementById("walletTab").classList.remove("hidden");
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
    products.forEach((product)=>{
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
            div_product_statuss.textContent = "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F";
        } else if (product.status === "inactive") {
            div_product_statuss.classList.add("status-inactive");
            div_product_statuss.textContent = "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644";
        } else if (product.status === "active") {
            div_product_statuss.classList.add("status-active");
            div_product_statuss.textContent = "\u0641\u0639\u0627\u0644";
        }
        //Add value
        h3.textContent = product.title;
        div_product_pricee.textContent = "\u062A\u0648\u0645\u0627\u0646" + product.price;
        btn_Edit.textContent = "\u270F\uFE0F \u0648\u06CC\u0631\u0627\u06CC\u0634";
        btn_Delete.textContent = "\uD83D\uDDD1\uFE0F \u062D\u0630\u0641";
        //Add ID
        btn_Edit.setAttribute("prodId", product.id);
        btn_Delete.setAttribute("prodId", product.id);
        //Add Event
        const closeModalBtn = document.getElementById("closeModalBtn");
        const modalDelete = document.getElementById("deleteModal");
        const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
        const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
        btn_Edit.addEventListener("click", ()=>{
            window.location.href = `edit-product.html?id=${product.id}&seller=true`;
        });
        btn_Delete.addEventListener("click", ()=>{
            modalDelete.classList.remove("hidden");
            confirmDeleteBtn.addEventListener("click", ()=>{
                fetch(`http://127.0.0.1:8080/product/delete-product/${product.id}`).then((res)=>{
                    return res.json();
                }).then((data)=>{
                    if (data.message === "ok") getProductSeller();
                });
            });
        });
        closeModalBtn.addEventListener("click", ()=>{
            modalDelete.classList.add("hidden");
        });
        cancelDeleteBtn.addEventListener("click", ()=>{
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
    fetch("http://127.0.0.1:8080/product/sellerProduct", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user,
            token
        })
    }).then((res)=>res.json()).then((products)=>{
        document.getElementById("productsgrid").innerHTML = "";
        createProductSeller(products);
    });
}

//# sourceMappingURL=seller-product.6541feaf.js.map
