document.addEventListener("DOMContentLoaded", ()=>{
    createCartOrder();
    document.getElementById("checkout-btn").addEventListener("click", ()=>{
        var total = JSON.parse(localStorage.getItem("total"));
        total = document.getElementById("total-price").textContent.split(" ")[0];
        localStorage.setItem("total", JSON.stringify(total));
        window.location.href = "checkout.html";
    });
});
function createCartOrder() {
    const orders = JSON.parse(localStorage.getItem("order")) || [];
    const cart_items = document.getElementById("cart-items");
    const spanTotal = document.getElementById("total-price");
    // var ses = JSON.parse(sessionStorage.getItem("orders")) || [];
    var total = 0;
    orders.forEach((item)=>{
        const divCartItem = document.createElement("div");
        const divCartItemInfo = document.createElement("div");
        const divCartItemTitle = document.createElement("div");
        const divCartItemPrice = document.createElement("div");
        const divCartItemquantity = document.createElement("div");
        const divCartItemTotal = document.createElement("div");
        const qty_btn_pos = document.createElement("button");
        const qty_btn_mine = document.createElement("button");
        const remove_btn = document.createElement("button");
        const qty_value = document.createElement("span");
        //Add class
        divCartItem.classList.add("cart-item");
        divCartItemInfo.classList.add("cart-item-info");
        divCartItemTitle.classList.add("cart-item-title");
        divCartItemPrice.classList.add("cart-item-price");
        divCartItemquantity.classList.add("cart-item-quantity");
        qty_btn_pos.classList.add("qty-btn");
        qty_btn_mine.classList.add("qty-btn");
        qty_value.classList.add("qty-value");
        divCartItemTotal.classList.add("cart-item-total");
        remove_btn.classList.add("remove-btn");
        //Add Value
        qty_value.id = "qty_value";
        divCartItemTitle.textContent = item.title;
        divCartItemPrice.textContent = item.price + " \u062A\u0648\u0645\u0627\u0646 ";
        // ses.push(item);
        qty_btn_pos.textContent = "+";
        qty_btn_mine.textContent = "-";
        qty_value.textContent = ' ' + item.quantity + ' ';
        divCartItemTotal.textContent = update_one_TotalPrice(item.price, qty_value.textContent);
        divCartItemTotal.id = "tot";
        remove_btn.textContent = "\uD83D\uDDD1\uFE0F";
        remove_btn.id = item.id;
        total = total + update_one_TotalPrice(item.price, item.quantity);
        //Add Event
        qty_btn_pos.addEventListener("click", ()=>{
            qty_value.textContent = parseInt(qty_value.textContent) + 1;
            persistCartQuantity(item, qty_value.textContent);
            const user = JSON.parse(localStorage.getItem("user"));
            if (user) {
                user.quantity = qty_value.textContent;
                localStorage.setItem("user", JSON.stringify(user));
            }
            divCartItemTotal.textContent = update_one_TotalPrice(item.price, qty_value.textContent);
            const newTotal = updateTotalprice();
            spanTotal.textContent = newTotal + " \u062A\u0648\u0645\u0627\u0646";
            localStorage.setItem("total", JSON.stringify(newTotal));
        });
        qty_btn_mine.addEventListener("click", ()=>{
            const nextQuantity = Math.max(1, parseInt(qty_value.textContent) - 1);
            qty_value.textContent = nextQuantity;
            persistCartQuantity(item, nextQuantity);
            const user = JSON.parse(localStorage.getItem("user"));
            if (user) {
                user.quantity = nextQuantity;
                localStorage.setItem("user", JSON.stringify(user));
            }
            divCartItemTotal.textContent = update_one_TotalPrice(item.price, nextQuantity);
            const newTotal = updateTotalprice();
            spanTotal.textContent = newTotal + " \u062A\u0648\u0645\u0627\u0646";
            localStorage.setItem("total", JSON.stringify(newTotal));
        });
        remove_btn.addEventListener("click", ()=>{
            const order_fordelete = JSON.parse(localStorage.getItem("order")) || [];
            var total = JSON.parse(localStorage.getItem("total"));
            const user = JSON.parse(localStorage.getItem("user"));
            for (const element of order_fordelete)if (parseInt(element.id) == parseInt(item.id)) {
                remove_btn.parentNode.parentNode.removeChild(remove_btn.parentNode);
                const filteredOrders = order_fordelete.filter((order)=>{
                    // چک می‌کنیم که id هر دو طرف (از localStorage و item) یکسان باشند
                    // تبدیل به string برای جلوگیری از مشکلات نوع داده (عدد و رشته)
                    return String(order.id) !== String(item.id);
                });
                if (!filteredOrders || filteredOrders.length == 0) {
                    localStorage.removeItem("order");
                    localStorage.removeItem("total");
                    user.quantity = 0;
                    localStorage.setItem("user", JSON.stringify(user));
                    cart_items.innerHTML = "";
                    createCartOrder();
                } else {
                    console.log(cart_items.children.length);
                    user.quantity = cart_items.children.length;
                    localStorage.setItem("user", JSON.stringify(user));
                    localStorage.setItem("order", JSON.stringify(filteredOrders));
                    //total local fix she
                    total = 0;
                    filteredOrders.forEach((order)=>{
                        total = total + update_one_TotalPrice(order.price, order.quantity);
                    });
                    localStorage.setItem("total", JSON.stringify(total));
                    cart_items.innerHTML = "";
                    createCartOrder();
                }
            }
        });
        //Append Child
        divCartItemInfo.appendChild(divCartItemTitle);
        divCartItemInfo.appendChild(divCartItemPrice);
        divCartItem.appendChild(divCartItemInfo);
        divCartItemquantity.appendChild(qty_btn_mine);
        divCartItemquantity.appendChild(qty_value);
        divCartItemquantity.appendChild(qty_btn_pos);
        divCartItem.appendChild(divCartItemquantity);
        divCartItem.appendChild(divCartItemTotal);
        divCartItem.appendChild(remove_btn);
        cart_items.appendChild(divCartItem);
    });
    spanTotal.textContent = updateTotalprice() + " \u062A\u0648\u0645\u0627\u0646";
    localStorage.setItem("total", JSON.stringify(total));
// sessionStorage.setItem("order", JSON.stringify(ses));
//   <div class="cart-item">
//     <div class="cart-item-info">
//       <div class="cart-item-title">قالب حرفه‌ی وب‌سایت</div>
//       <div class="cart-item-price">120,000 تومان</div>
//     </div>
//     <div class="cart-item-quantity">
//       <button class="qty-btn">-</button>
//       <span class="qty-value">1</span>
//       <button class="qty-btn">+</button>
//     </div>
//     <div class="cart-item-total">120,000 تومان</div>
//     <button class="remove-btn">🗑️</button>
//   </div>
// console.log(orders);
}
function update_one_TotalPrice(price, quantity) {
    var total = 0;
    total = parseInt(price) * parseInt(quantity);
    return total;
}
function updateTotalprice() {
    const cart_items = document.getElementById("cart-items");
    const array_price = cart_items.querySelectorAll("#tot");
    var total = 0;
    array_price.forEach((price)=>{
        total = total + parseInt(price.textContent);
    });
    return total;
}
function persistCartQuantity(item, quantity) {
    const orders = JSON.parse(localStorage.getItem("order")) || [];
    const updated = orders.map((order)=>String(order.id) === String(item.id) ? {
            ...order,
            quantity: Number(quantity)
        } : order);
    localStorage.setItem("order", JSON.stringify(updated));
}

//# sourceMappingURL=cartOrder.f20637fc.js.map
