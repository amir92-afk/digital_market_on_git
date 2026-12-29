import { onPageReady } from "./spa-lifecycle.js";
import { authFetch } from "./authFetch.js";
import { updateCartCount } from "./cart.js";
import { addCartItem, writeCart } from "./cart-storage.js";
import { renderPrice, formatPriceInput, toPriceDigits } from "./price-format.js";
onPageReady("newProduct", () => {
  const productForm = document.getElementById("productForm");
  const priceInput = document.getElementById("price");
  if (!productForm || !priceInput) return;

  priceInput.addEventListener("input", () => {
    formatPriceInput(priceInput);
    priceInput.setCustomValidity("");
  });

  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    newProduct();
  });

  function newProduct() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user || !user.id) {
      alert("برای افزودن محصول ابتدا وارد حساب کاربری شوید.");
      window.spaNavigate("index.html#login");
      return;
    }

    const title = document.getElementById("title").value.trim();
    const price = toPriceDigits(priceInput.value);
    const numericPrice = Number(price);

    if (!price || !Number.isSafeInteger(numericPrice) || numericPrice <= 0) {
      priceInput.setCustomValidity("قیمت را به‌صورت یک عدد صحیح بزرگ‌تر از صفر وارد کنید.");
      priceInput.reportValidity();
      return;
    }

    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("sellerid", user.id);

    const selectedFile = document.getElementById("file").files[0];
    if (selectedFile) formData.append("file", selectedFile);

    authFetch("http://127.0.0.1:8080/product/add-product", {
      method: "POST",
      body: formData,
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.message !== "ok") {
          throw new Error(data.error || data.message || "ثبت محصول انجام نشد.");
        }
        window.spaNavigate("index.html");
      })
      .catch((error) => {
        alert(error.message || "ثبت محصول انجام نشد. دوباره تلاش کنید.");
      });
  }
});
//inside product.html
onPageReady("product", function () {
  if (!document.getElementById("productDetail")) return;
  // document.getElementById("buyNowBtn").addEventListener("click", () => {
  //   productDetail();
  // });
  const reviewbtn = document.getElementById("reviewbtn");
  const detailbtn = document.getElementById("detailbtn");
  const similarbtn = document.getElementById("similarbtn");
  const addToCartBtn = document.getElementById("addToCartBtn");
  if (!reviewbtn || !detailbtn || !similarbtn || !addToCartBtn) return;
  productDetail();
  detailbtn.addEventListener("click", () => {
    detailbtn.classList.add("active");
    reviewbtn.classList.remove("active");
    similarbtn.classList.remove("active");
    document.getElementById("detailsTab").classList.remove("hidden");
    document.getElementById("reviewsTab").classList.add("hidden");
    document.getElementById("similarTab").classList.add("hidden");
  });
  reviewbtn.addEventListener("click", () => {
    getReviews();
    detailbtn.classList.remove("active");
    reviewbtn.classList.add("active");
    similarbtn.classList.remove("active");

    document.getElementById("detailsTab").classList.add("hidden");
    document.getElementById("reviewsTab").classList.remove("hidden");
    document.getElementById("similarTab").classList.add("hidden");
    const submitReviewBtn = document.getElementById("submitReviewBtn");
    submitReviewBtn.addEventListener("click", () => {
      newReview();
    });
  });
  similarbtn.addEventListener("click", () => {
    detailbtn.classList.remove("active");
    reviewbtn.classList.remove("active");
    similarbtn.classList.add("active");

    document.getElementById("detailsTab").classList.add("hidden");
    document.getElementById("reviewsTab").classList.add("hidden");
    document.getElementById("similarTab").classList.remove("hidden");
  });
  addToCartBtn.addEventListener("click", () => {
    addToCart();
  });
  const buyNowBtn = document.getElementById("buyNowBtn");
  buyNowBtn.addEventListener("click", () => {
    buyNow();
  });
});
function buyNow() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  if (productId) {
    authFetch(`http://127.0.0.1:8080/product/product/${productId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const order = [{ id: data.id, title: data.title, price: data.price, quantity: 1 }];
        writeCart(order);
        localStorage.setItem("total", JSON.stringify(data.price));
        if (window.spaNavigate) window.spaNavigate("checkout.html"); else window.location.href = "checkout.html";
      });
  }
}
function productDetail() {
  // دریافت ID محصول از URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  if (productId) {
    authFetch(`http://127.0.0.1:8080/product/product/${productId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        document.getElementById("productTitle").textContent = data.title;
        document.getElementById("sellerName").textContent = data.seller.name;
        document.getElementById("category").textContent = data.category;
        document.getElementById("downloadCount").textContent =
          data.download_count;
        renderPrice(
          document.getElementById("productPrice"),
          data.price,
          "price-display--card"
        );
        document.getElementById("productDesc").textContent = data.description;
      });
  }
}
function newReview() {
  const token = JSON.parse(localStorage.getItem("token"));
  const urlparams = new URLSearchParams(window.location.search);
  const product_id = urlparams.get("id");
  const comment = document.getElementById("reviewText").value;
  const rating = document.getElementById("reviewRating").value;
  authFetch("http://127.0.0.1:8080/review/new-review", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: token,
      productId: product_id,
      comment: comment,
      rating: rating,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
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
  if (!currentUser || currentUser.role !== "admin") {
    authFetch(`http://127.0.0.1:8080/review/getReviews/${product_id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((reviews) => {
        createReview(reviews);
      });
  } else {
    authFetch(`http://127.0.0.1:8080/review/getReviewsAdmin/${product_id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((reviews) => {
        createReviewAdmin(reviews);
      });
  }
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
  Reviews.forEach((review) => {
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
    if (review.rating == 1) {
      span_rating.textContent = "⭐";
    } else if (review.rating == 2) {
      span_rating.textContent = "⭐⭐";
    } else if (review.rating == 3) {
      span_rating.textContent = "⭐⭐⭐";
    } else if (review.rating == 4) {
      span_rating.textContent = "⭐⭐⭐⭐";
    } else if (review.rating == 5) {
      span_rating.textContent = "⭐⭐⭐⭐⭐";
    }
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
  Reviews.forEach((review) => {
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
    if (review.rating == 1) {
      span_rating.textContent = "⭐";
    } else if (review.rating == 2) {
      span_rating.textContent = "⭐⭐";
    } else if (review.rating == 3) {
      span_rating.textContent = "⭐⭐⭐";
    } else if (review.rating == 4) {
      span_rating.textContent = "⭐⭐⭐⭐";
    } else if (review.rating == 5) {
      span_rating.textContent = "⭐⭐⭐⭐⭐";
    }
    div_review_comment.textContent = review.comment;
    option1.textContent = "انتخاب کنید";
    option2.textContent = "rejected";
    option3.textContent = "approved";
    option2.value = "rejected";
    option3.value = "approved";
    save_status_btn.textContent = "ثبت";
    //Add Event
    save_status_btn.addEventListener("click", () => {
      const statusSelected = select.value;
      authFetch(`http://127.0.0.1:8080/review/updateStatus`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          revId: review.id,
          status: statusSelected,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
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
function addToCart() {
  const urlparams = new URLSearchParams(window.location.search);
  const product_id = urlparams.get("id");
  authFetch(`http://127.0.0.1:8080/product/product/${product_id}`)
    .then((res) => res.json())
    .then((data) => {
      fixorder(data);
      updateCartCount();
    });
}
function fixorder(data) {
  addCartItem(data);
}
