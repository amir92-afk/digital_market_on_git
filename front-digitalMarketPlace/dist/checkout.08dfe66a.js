document.addEventListener("DOMContentLoaded", ()=>{
    main();
    // totalPrice();
    document.getElementById("finalPayBtn").addEventListener("click", ()=>{
        const orders = JSON.parse(localStorage.getItem("order")) || [];
        const total = document.getElementById("totalAmount").textContent;
        fetch("http://127.0.0.1:8080/product/payment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                orders: orders,
                total: total
            })
        }).then((res)=>{
            return res.json();
        }).then((data)=>{
            // console.log(data);
            window.location.href = data.url;
        });
    });
});
function main() {
    const payableAmount = document.getElementById("payableAmount");
    const total = JSON.parse(localStorage.getItem("total")) || 0;
    payableAmount.textContent = total + " \u062A\u0648\u0645\u0627\u0646 ";
    document.getElementById("totalAmount").textContent = total + " \u062A\u0648\u0645\u0627\u0646 ";
    // <div class="cart-item">
    //   <span class="item-name">کتاب آموزش جاوااسکریپت</span>
    //   <span class="item-price">85,000 تومان</span>
    // </div>
    const ordres = JSON.parse(localStorage.getItem("order")) || [];
    ordres.forEach((item)=>{
        const div = document.createElement("div");
        const spanTitle = document.createElement("span");
        const spanPrice = document.createElement("span");
        div.classList.add("cart-item");
        spanTitle.classList.add("item-name");
        spanPrice.classList.add("item-price");
        spanPrice.textContent = item.price;
        spanTitle.textContent = item.title;
        div.appendChild(spanTitle);
        div.appendChild(spanPrice);
        document.getElementById("cartItemsList").appendChild(div);
    });
}
function totalPrice() {
    var itemTotalPrice = 0;
    const ordres = JSON.parse(localStorage.getItem("order")) || [];
    console.log(ordres);
    ordres.forEach((item)=>{
        itemTotalPrice = item.price * item.quantity;
        return itemTotalPrice;
    });
}

//# sourceMappingURL=checkout.08dfe66a.js.map
