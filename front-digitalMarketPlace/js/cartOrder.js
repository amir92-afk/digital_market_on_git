import { onPageReady } from "./spa-lifecycle.js";
import { readCart, writeCart } from "./cart-storage.js";
import { renderPrice } from "./price-format.js";

onPageReady("cartOrder", () => {
  renderCartOrder();

  const checkoutButton = document.getElementById("checkout-btn");
  checkoutButton?.addEventListener("click", () => {
    const orders = readCart();
    if (orders.length === 0) return;
    const total = calculateCartTotal(orders);
    localStorage.setItem("total", JSON.stringify(total));
    if (window.spaNavigate) window.spaNavigate("checkout.html"); else window.location.href = "checkout.html";
  });

  if (!window.__cartOrderGlobalListenersBound) {
    window.addEventListener("authStateChanged", renderCartOrder);
    window.addEventListener("storage", (event) => {
      if (
        event.key === "user" ||
        event.key === "token" ||
        event.key === null ||
        (typeof event.key === "string" && event.key.startsWith("order_"))
      ) {
        renderCartOrder();
      }
    });
    window.__cartOrderGlobalListenersBound = true;
  }
});

function renderCartOrder() {
  const cartItems = document.getElementById("cart-items");
  const totalElement = document.getElementById("total-price");
  const checkoutButton = document.getElementById("checkout-btn");
  if (!cartItems || !totalElement) return;

  const orders = readCart();
  cartItems.replaceChildren();

  if (orders.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "cart-empty";
    emptyMessage.textContent = "سبد خرید شما خالی است.";
    cartItems.appendChild(emptyMessage);
    localStorage.removeItem("total");
    renderPrice(totalElement, 0, "price-display--total");
    if (checkoutButton) checkoutButton.disabled = true;
    return;
  }

  orders.forEach((item) => {
    const row = document.createElement("div");
    const info = document.createElement("div");
    const title = document.createElement("div");
    const price = document.createElement("div");
    const quantityControls = document.createElement("div");
    const decrementButton = document.createElement("button");
    const incrementButton = document.createElement("button");
    const quantityValue = document.createElement("span");
    const itemTotal = document.createElement("div");
    const removeButton = document.createElement("button");

    row.className = "cart-item";
    info.className = "cart-item-info";
    title.className = "cart-item-title";
    price.className = "cart-item-price";
    quantityControls.className = "cart-item-quantity";
    decrementButton.className = "qty-btn";
    incrementButton.className = "qty-btn";
    quantityValue.className = "qty-value";
    itemTotal.className = "cart-item-total";
    removeButton.className = "remove-btn";

    title.textContent = item.title || "محصول";
    renderPrice(price, item.price, "price-display--compact");

    const quantity = normalizeQuantity(item.quantity);
    quantityValue.textContent = new Intl.NumberFormat("fa-IR").format(quantity);
    decrementButton.type = "button";
    incrementButton.type = "button";
    removeButton.type = "button";
    decrementButton.textContent = "-";
    incrementButton.textContent = "+";
    removeButton.textContent = "🗑️";
    renderPrice(itemTotal, calculateItemTotal(item.price, quantity), "price-display--compact");

    decrementButton.addEventListener("click", () => {
      updateCartItemQuantity(item.id, Math.max(1, quantity - 1));
    });
    incrementButton.addEventListener("click", () => {
      updateCartItemQuantity(item.id, Math.min(Number.MAX_SAFE_INTEGER, quantity + 1));
    });
    removeButton.addEventListener("click", () => {
      const updatedOrders = readCart().filter((order) => String(order.id) !== String(item.id));
      writeCart(updatedOrders);
      renderCartOrder();
    });

    info.append(title, price);
    quantityControls.append(decrementButton, quantityValue, incrementButton);
    row.append(info, quantityControls, itemTotal, removeButton);
    cartItems.appendChild(row);
  });

  const total = calculateCartTotal(orders);
  localStorage.setItem("total", JSON.stringify(total));
  renderPrice(totalElement, total, "price-display--total");
  if (checkoutButton) checkoutButton.disabled = false;
}

function updateCartItemQuantity(itemId, quantity) {
  const updatedOrders = readCart().map((item) => {
    if (String(item.id) !== String(itemId)) return item;
    return { ...item, quantity };
  });
  writeCart(updatedOrders);
  renderCartOrder();
}

function normalizeQuantity(value) {
  const quantity = Number(value);
  return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 1;
}

function calculateItemTotal(price, quantity) {
  const amount = Number(price);
  const count = Number(quantity);
  if (!Number.isFinite(amount) || !Number.isFinite(count)) return 0;
  return Math.round(amount * count);
}

function calculateCartTotal(orders) {
  return orders.reduce(
    (total, item) => total + calculateItemTotal(item.price, normalizeQuantity(item.quantity)),
    0
  );
}
