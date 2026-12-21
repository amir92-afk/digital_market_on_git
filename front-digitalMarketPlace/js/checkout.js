import { authFetch } from "./authFetch.js";
import { renderPrice, createPriceDisplay } from "./price-format.js";
document.addEventListener("DOMContentLoaded", () => {
  main();
  // totalPrice();
  document.getElementById("finalPayBtn").addEventListener("click", () => {
    const orders = JSON.parse(localStorage.getItem("order")) || [];
    const total = calculateTotal(orders);
    localStorage.setItem("total", JSON.stringify(total));

    authFetch("http://127.0.0.1:8080/product/payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ orders: orders, total: total }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.url) throw new Error(data.error || "شروع پرداخت ناموفق بود");
        window.location.href = data.url;
      })
      .catch((error) => {
        alert(error.message || "خطا در اتصال به درگاه پرداخت");
      });
  });
});
function main() {
  const payableAmount = document.getElementById("payableAmount");
  const orders = JSON.parse(localStorage.getItem("order")) || [];
  const total = calculateTotal(orders);
  localStorage.setItem("total", JSON.stringify(total));
  renderPrice(payableAmount, total, "price-display--total");
  renderPrice(document.getElementById("totalAmount"), total, "price-display--total");
  // <div class="cart-item">
  //   <span class="item-name">کتاب آموزش جاوااسکریپت</span>
  //   <span class="item-price">85,000 تومان</span>
  // </div>
  const ordres = JSON.parse(localStorage.getItem("order")) || [];
  ordres.forEach((item) => {
    const div = document.createElement("div");
    const spanTitle = document.createElement("span");
    const spanPrice = createPriceDisplay(item.price, "price-display--compact");
    div.classList.add("cart-item");
    spanTitle.classList.add("item-name");
    spanPrice.classList.add("item-price");

    spanTitle.textContent = item.title;
    div.appendChild(spanTitle);
    div.appendChild(spanPrice);
    document.getElementById("cartItemsList").appendChild(div);
  });
}

function calculateTotal(orders) {
  return orders.reduce((total, item) => {
    const price = Number(item.price);
    const quantity = Number(item.quantity ?? 1);
    if (!Number.isFinite(price) || !Number.isFinite(quantity)) return total;
    return total + Math.round(price * quantity);
  }, 0);
}
