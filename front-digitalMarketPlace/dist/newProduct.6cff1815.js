//inside newProduct.html
const productForm = document.getElementById("productForm");
if (productForm) {
    productForm.addEventListener("submit", (e)=>{
        e.preventDefault();
        newProduct();
    });
    function newProduct() {
        const user = JSON.parse(localStorage.getItem("user"));
        const title = document.getElementById("title").value;
        const price = document.getElementById("price").value;
        const category = document.getElementById("category").value;
        const description = document.getElementById("description").value;
        const sellerid = user.id;
        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("category", category);
        formData.append("description", description);
        formData.append("sellerid", sellerid);
        formData.append("file", document.getElementById("file").files[0]);
        fetch("http://127.0.0.1:8080/product/add-product", {
            method: "POST",
            body: formData
        }).then((res)=>{
            return res.json();
        }).then((data)=>{
            if (data.message === "ok") window.location.href = "/";
        });
    }
}
//inside product.html
document.addEventListener("DOMContentLoaded", function() {
    productDetail();
    // document.getElementById("buyNowBtn").addEventListener("click", () => {
    //   productDetail();
    // });
    const reviewbtn = document.getElementById("reviewbtn");
    const detailbtn = document.getElementById("detailbtn");
    const similarbtn = document.getElementById("similarbtn");
    const addToCartBtn = document.getElementById("addToCartBtn");
    // const buyNowBtn = document.getElementById("buyNowBtn");
    detailbtn.addEventListener("click", ()=>{
        detailbtn.classList.add("active");
        reviewbtn.classList.remove("active");
        similarbtn.classList.remove("active");
        document.getElementById("detailsTab").classList.remove("hidden");
        document.getElementById("reviewsTab").classList.add("hidden");
        document.getElementById("similarTab").classList.add("hidden");
    });
    reviewbtn.addEventListener("click", ()=>{
        getReviews();
        detailbtn.classList.remove("active");
        reviewbtn.classList.add("active");
        similarbtn.classList.remove("active");
        document.getElementById("detailsTab").classList.add("hidden");
        document.getElementById("reviewsTab").classList.remove("hidden");
        document.getElementById("similarTab").classList.add("hidden");
        const submitReviewBtn = document.getElementById("submitReviewBtn");
        submitReviewBtn.addEventListener("click", ()=>{
            newReview();
        });
    });
    similarbtn.addEventListener("click", ()=>{
        detailbtn.classList.remove("active");
        reviewbtn.classList.remove("active");
        similarbtn.classList.add("active");
        document.getElementById("detailsTab").classList.add("hidden");
        document.getElementById("reviewsTab").classList.add("hidden");
        document.getElementById("similarTab").classList.remove("hidden");
    });
    addToCartBtn.addEventListener("click", ()=>{
        addToCart();
    });
    const buyNowBtn = document.getElementById("buyNowBtn");
    buyNowBtn.addEventListener("click", ()=>{
        buyNow();
    });
});
function buyNow() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id");
    if (productId) fetch(`http://127.0.0.1:8080/product/product/${productId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((data)=>{
        var total = JSON.parse(localStorage.getItem("total")) || [];
        total = data.price;
        localStorage.setItem("total", JSON.stringify(total));
        window.location.href = "checkout.html";
    });
}
function productDetail() {
    // دریافت ID محصول از URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id");
    if (productId) fetch(`http://127.0.0.1:8080/product/product/${productId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        console.log(data);
        document.getElementById("productTitle").textContent = data.title;
        document.getElementById("sellerName").textContent = data.seller.name;
        document.getElementById("category").textContent = data.category;
        document.getElementById("downloadCount").textContent = data.download_count;
        document.getElementById("productPrice").textContent = data.price + " \u062A\u0648\u0645\u0627\u0646 ";
        document.getElementById("productDesc").textContent = data.description;
    });
}
function newReview() {
    const token = JSON.parse(localStorage.getItem("token"));
    const urlparams = new URLSearchParams(window.location.search);
    const product_id = urlparams.get("id");
    const comment = document.getElementById("reviewText").value;
    const rating = document.getElementById("reviewRating").value;
    fetch("http://127.0.0.1:8080/review/new-review", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            token: token,
            productId: product_id,
            comment: comment,
            rating: rating
        })
    }).then((res)=>res.json()).then((data)=>{
        if (data.message === "ok") {
            document.getElementById("reviewRating").value = "5";
            document.getElementById("reviewText").value = "";
            getReviews();
        }
    });
}
function getReviews() {
    // product Id bayad befrestim
    const urlparams = new URLSearchParams(window.location.search);
    const product_id = urlparams.get("id");
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (currentUser.role !== "admin") fetch(`http://127.0.0.1:8080/review/getReviews/${product_id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((reviews)=>{
        createReview(reviews);
    });
    else fetch(`http://127.0.0.1:8080/review/getReviewsAdmin/${product_id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((reviews)=>{
        createReviewAdmin(reviews);
    });
}
function createReview(Reviews) {
    // <div class="review-item">
    //   <div class="review-header">
    //     <span class="reviewer">علی رضایی</span>
    //     <span class="rating-stars">⭐⭐⭐⭐</span>
    //     <span class="review-date">۱۴۰۲/۰۱/۱۵</span>
    //   </div>
    //   <div class="review-comment">
    //     قالب بسیار حرفه‌ای و پشتیبانی عالی. پیشنهاد می‌کنم.
    //   </div>
    // </div>
    const reviewsList = document.getElementById("reviewsList");
    reviewsList.innerHTML = "";
    Reviews.forEach((review)=>{
        const div_review_item = document.createElement("div");
        const div_review_header = document.createElement("div");
        const div_review_comment = document.createElement("div");
        const span_reviewer = document.createElement("span");
        const span_rating = document.createElement("span");
        const span_date = document.createElement("span");
        //Add class
        div_review_item.classList.add("review-item");
        div_review_header.classList.add("review-header");
        div_review_comment.classList.add("review-comment");
        span_reviewer.classList.add("reviewer");
        span_rating.classList.add("rating-stars");
        span_date.classList.add("review-date");
        //Add value
        span_reviewer.textContent = review.user.name;
        span_date.textContent = review.createdAt.split("-")[0];
        if (review.rating == 1) span_rating.textContent = "\u2B50";
        else if (review.rating == 2) span_rating.textContent = "\u2B50\u2B50";
        else if (review.rating == 3) span_rating.textContent = "\u2B50\u2B50\u2B50";
        else if (review.rating == 4) span_rating.textContent = "\u2B50\u2B50\u2B50\u2B50";
        else if (review.rating == 5) span_rating.textContent = "\u2B50\u2B50\u2B50\u2B50\u2B50";
        div_review_comment.textContent = review.comment;
        //Append Child
        div_review_header.appendChild(span_reviewer);
        div_review_header.appendChild(span_rating);
        div_review_header.appendChild(span_date);
        div_review_item.appendChild(div_review_header);
        div_review_item.appendChild(div_review_comment);
        reviewsList.appendChild(div_review_item);
    });
}
function createReviewAdmin(Reviews) {
    // <select id="category">
    //   <option>انتخاب کنید</option>
    //   <option value="inactive">inactive</option>
    //   <option value="active">active</option>
    // </select>
    // <button id="statusBtn" class="btn-secondary">ثبت </button>
    const reviewsList = document.getElementById("reviewsList");
    reviewsList.innerHTML = "";
    Reviews.forEach((review)=>{
        const div_review_item = document.createElement("div");
        const div_review_header = document.createElement("div");
        const div_review_comment = document.createElement("div");
        const span_reviewer = document.createElement("span");
        const span_rating = document.createElement("span");
        const span_date = document.createElement("span");
        const select = document.createElement("select");
        const option1 = document.createElement("option");
        const option2 = document.createElement("option");
        const option3 = document.createElement("option");
        const save_status_btn = document.createElement("button");
        //Add class
        div_review_item.classList.add("review-item");
        div_review_header.classList.add("review-header");
        div_review_comment.classList.add("review-comment");
        span_reviewer.classList.add("reviewer");
        span_rating.classList.add("rating-stars");
        span_date.classList.add("review-date");
        save_status_btn.classList.add("btn-secondary");
        //Add Id
        select.id = "statusReview";
        save_status_btn.id = "statusBtn";
        //Add value
        span_reviewer.textContent = review.user.name;
        span_date.textContent = review.createdAt.split("-")[0];
        if (review.rating == 1) span_rating.textContent = "\u2B50";
        else if (review.rating == 2) span_rating.textContent = "\u2B50\u2B50";
        else if (review.rating == 3) span_rating.textContent = "\u2B50\u2B50\u2B50";
        else if (review.rating == 4) span_rating.textContent = "\u2B50\u2B50\u2B50\u2B50";
        else if (review.rating == 5) span_rating.textContent = "\u2B50\u2B50\u2B50\u2B50\u2B50";
        div_review_comment.textContent = review.comment;
        option1.textContent = "\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F";
        option2.textContent = "rejected";
        option3.textContent = "approved";
        option2.value = "rejected";
        option3.value = "approved";
        save_status_btn.textContent = "\u062B\u0628\u062A";
        //Add Event
        save_status_btn.addEventListener("click", ()=>{
            const statusSelected = select.value;
            fetch(`http://127.0.0.1:8080/review/updateStatus`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    revId: review.id,
                    status: statusSelected
                })
            }).then((res)=>res.json()).then((data)=>{
                console.log(data);
            });
        });
        //Append Child
        select.appendChild(option1);
        select.appendChild(option2);
        select.appendChild(option3);
        div_review_header.appendChild(span_reviewer);
        div_review_header.appendChild(span_rating);
        div_review_header.appendChild(span_date);
        div_review_item.appendChild(div_review_header);
        div_review_item.appendChild(div_review_comment);
        div_review_item.appendChild(select);
        div_review_item.appendChild(save_status_btn);
        reviewsList.appendChild(div_review_item);
    });
}
function updateCartCount() {
    const currentUser = JSON.parse(localStorage.getItem("user"));
    currentUser.quantity = parseInt(currentUser.quantity) + 1;
    const user = {
        ...currentUser,
        quantity: currentUser.quantity
    };
    localStorage.setItem("user", JSON.stringify(user));
}
function addToCart() {
    const urlparams = new URLSearchParams(window.location.search);
    const product_id = urlparams.get("id");
    fetch(`http://127.0.0.1:8080/product/product/${product_id}`).then((res)=>res.json()).then((data)=>{
        fixorder(data);
        updateCartCount();
    });
}
function fixorder(data) {
    // 1. دریافت لیست فعلی سفارش‌ها (اگر خالی بود آرایه خالی)
    let orders = JSON.parse(localStorage.getItem("order")) || [];
    let quantity = 0;
    // 2. فرض کنید data همان محصولی است که می‌خواهید اضافه کنید
    //    (در کد خودتان حتماً باید data را داشته باشید)
    //    مثال: const data = { id: 5, title: "product", price: 10000 };
    // 3. بررسی وجود محصول با id یکسان
    const existingIndex = orders.findIndex((item)=>item.id === data.id);
    if (existingIndex !== -1) // اگر موجود بود: quantity را یک واحد افزایش بده
    orders[existingIndex].quantity += 1;
    else {
        // اگر جدید بود: quantity اولیه 1 را به آن اضافه کن
        data.quantity = 1;
        orders.push(data);
    }
    // 4. ذخیره مجدد در localStorage
    localStorage.setItem("order", JSON.stringify(orders));
}

//# sourceMappingURL=newProduct.6cff1815.js.map
