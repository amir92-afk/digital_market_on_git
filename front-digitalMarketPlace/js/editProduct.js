import { onPageReady } from "./spa-lifecycle.js";
import { authFetch } from "./authFetch.js";
import { formatPriceInput, toPriceDigits } from "./price-format.js";

let editForm = null;
let priceInput = null;

onPageReady("edit-product", () => {
  editForm = document.getElementById("editForm");
  priceInput = document.getElementById("price");
  if (!editForm || !priceInput) return;

  priceInput.addEventListener("input", () => {
    formatPriceInput(priceInput);
    priceInput.setCustomValidity("");
  });

  getEditProduct();

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const price = toPriceDigits(priceInput.value);
    const numericPrice = Number(price);

    if (!price || !Number.isSafeInteger(numericPrice) || numericPrice <= 0) {
      priceInput.setCustomValidity("قیمت را به‌صورت یک عدد صحیح بزرگ‌تر از صفر وارد کنید.");
      priceInput.reportValidity();
      return;
    }

    priceInput.setCustomValidity("");
    const urlParams = new URLSearchParams(window.location.search);
    const isSeller = Boolean(urlParams.get("seller"));
    postEditProduct(isSeller, price);
  });
});

async function getEditProduct() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  if (!productId) {
    if (window.spaNavigate) window.spaNavigate("/"); else window.location.href = "/";
    return;
  }

  try {
    const response = await authFetch(`http://127.0.0.1:8080/product/product/${encodeURIComponent(productId)}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("دریافت اطلاعات محصول ناموفق بود.");
    }

    const data = await response.json();

    document.getElementById("productId").value = data.id;
    document.getElementById("title").value = data.title ?? "";
    document.getElementById("category").value = data.category ?? "";
    document.getElementById("description").value = data.description ?? "";

    const numericPrice = Number(String(data.price ?? "").replace(/[٬,]/g, ""));
    if (Number.isFinite(numericPrice) && numericPrice >= 0) {
      priceInput.value = String(Math.round(numericPrice));
      formatPriceInput(priceInput);
    } else {
      priceInput.value = "";
    }
  } catch (error) {
    console.error("خطا در دریافت محصول:", error);
    alert("اطلاعات محصول بارگذاری نشد. صفحه را دوباره بارگذاری کنید.");
  }
}

async function postEditProduct(isSeller, price) {
  const formData = new FormData();
  formData.append("title", document.getElementById("title").value.trim());
  formData.append("price", price);
  formData.append("category", document.getElementById("category").value);
  formData.append("description", document.getElementById("description").value.trim());
  formData.append("id", document.getElementById("productId").value);

  const selectedFile = document.getElementById("file").files[0];
  if (selectedFile) {
    formData.append("file", selectedFile);
  }

  const endpoint = isSeller
    ? "http://127.0.0.1:8080/product/edit-product-seller"
    : "http://127.0.0.1:8080/product/edit-product";

  try {
    const response = await authFetch(endpoint, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.ok && data.message === "ok") {
      if (window.spaNavigate) window.spaNavigate("/"); else window.location.href = "/";
      return;
    }

    throw new Error(data.message || "ذخیره تغییرات ناموفق بود.");
  } catch (error) {
    console.error("خطا در ویرایش محصول:", error);
    alert(error.message || "ذخیره تغییرات انجام نشد. دوباره تلاش کنید.");
  }
}
