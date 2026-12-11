document.addEventListener("DOMContentLoaded", ()=>{
    const urlparams = new URLSearchParams(window.location.search);
    const btn_products = document.getElementById("products");
    const orderIds = urlparams.get("orderIds");
    const userName = JSON.parse(localStorage.getItem("user")) || [];
    if (orderIds) {
        const orIds = JSON.parse(localStorage.getItem(`${userName.id}`)) || [];
        if (orIds) {
            // orderIds.split(",").map((id) => orIds.push(id));
            const newIds = orderIds.split(",").map((id)=>id.trim());
            newIds.forEach((id)=>{
                if (!orIds.includes(id)) orIds.push(id);
            });
        }
        localStorage.setItem(`${userName.id}`, JSON.stringify(orIds));
    }
    btn_products.addEventListener("click", ()=>{
        if (userName.role === "seller") {
            document.getElementById("profile").classList.remove("active");
            document.getElementById("downloads").classList.remove("active");
            btn_products.classList.add("active");
            document.getElementById("downloadsTab").classList.add("hidden");
            document.getElementById("dashboard-products").classList.remove("hidden");
            fetch(`http://127.0.0.1:8080/product/sellerProduct/${userName.id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }).then((res)=>res.json()).then((data)=>{
                window.location.href = "seller-product.html";
            // document
            //   .getElementById("dashboard-products")
            //   .classList.remove("hidden");
            // createProductSeller(data);
            });
        }
        if (userName.role === "admin") fetch(`http://127.0.0.1:8080/product/adminProduct`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                user: userName
            })
        }).then((res)=>{
            return res.json();
        }).then((data)=>{
            window.location.href = "admin-product.html";
        // createProductAdmin(data);
        });
    });
    document.getElementById("userName").textContent = userName.name;
    document.getElementById("userEmail").textContent = userName.email;
    window.history.replaceState({}, "", window.location.pathname);
    const downloadsBtn = document.getElementById("downloads");
    const profile = document.getElementById("profile");
    downloadsBtn.addEventListener("click", ()=>{
        profile.classList.remove("active");
        downloadsBtn.classList.add("active");
        btn_products.classList.remove("active");
        document.getElementById("downloadsTab").classList.remove("hidden");
        document.getElementById("dashboard-products").classList.add("hidden");
        createOrder();
    });
    profile.addEventListener("click", ()=>{
        downloadsBtn.classList.remove("active");
        profile.classList.add("active");
        btn_products.classList.remove("active");
        document.getElementById("downloadsTab").classList.add("hidden");
        document.getElementById("dashboard-products").classList.add("hidden");
    });
});
function createOrder() {
    const user = JSON.parse(localStorage.getItem("user"));
    const orderIds = JSON.parse(localStorage.getItem(`${user.id}`)) || [];
    fetch("http://127.0.0.1:8080/product/checkOrder", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: user.id,
            orderIds
        })
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        if (data.message === "ok") {
            document.getElementById("items").innerHTML = "";
            orderIds.forEach((item)=>{
                const div_downloadItem = document.createElement("div");
                const div_downloadInfo = document.createElement("div");
                const strong = document.createElement("strong");
                const span_date = document.createElement("span");
                const span_hajm = document.createElement("span");
                const downloadbtn = document.createElement("button");
                //Add class
                div_downloadItem.classList.add("download-item");
                div_downloadInfo.classList.add("download-info");
                downloadbtn.classList.add("download-btn");
                strong.id = "tt";
                span_date.id = "dd";
                span_hajm.id = "hj";
                downloadbtn.id = "downloadbtn";
                //Add value
                fetch(`http://127.0.0.1:8080/product/product/${item}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }).then((res)=>{
                    return res.json();
                }).then((data)=>{
                    strong.textContent = data.title;
                    span_date.textContent = data.createdAt;
                    span_hajm.textContent = formatFileSize(data.file_size);
                });
                downloadbtn.textContent = "Download";
                downloadbtn.setAttribute("order-Id", `${item}`);
                //Add Event
                downloadbtn.addEventListener("click", (e)=>{
                    const user = JSON.parse(localStorage.getItem("user")) || [];
                    fetch("http://127.0.0.1:8080/product/getDownload", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            orderIds
                        })
                    }).then((res)=>{
                        return res.json();
                    }).then(async (data)=>{
                        const btnId = e.target.getAttribute("order-id");
                        for (const element of data){
                            console.log(btnId + "" + element.product.id);
                            if (element.product.id == btnId) {
                                window.location.href = `http://127.0.0.1:8080/product/dd/${element.product.id}`;
                                break;
                            } else {
                                console.log(false);
                                break;
                            }
                        }
                    });
                });
                //Append child
                div_downloadInfo.appendChild(strong);
                div_downloadInfo.appendChild(span_date);
                div_downloadInfo.appendChild(span_hajm);
                div_downloadItem.appendChild(div_downloadInfo);
                div_downloadItem.appendChild(downloadbtn);
                document.getElementById("items").appendChild(div_downloadItem);
            });
        } else console.log("not access");
    });
}
function formatFileSize(bytes) {
    if (bytes === 0) return "0 \u0628\u0627\u06CC\u062A";
    const k = 1024;
    const sizes = [
        "\u0628\u0627\u06CC\u062A",
        "KB",
        "MB",
        "GB",
        "TB"
    ];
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
    products.forEach((product)=>{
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
        p.textContent = product.price;
        button.textContent = "\u062C\u0632\u0626\u06CC\u0627\u062A";
        span.textContent = product.status;
        //Add event
        button.addEventListener("click", ()=>{
            window.location.href = `product.html?id=${product.id}`;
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
                    dashboard_products.innerHTML = "";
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
        dashboard_products.appendChild(div);
    });
}

//# sourceMappingURL=dashboard.a585de04.js.map
