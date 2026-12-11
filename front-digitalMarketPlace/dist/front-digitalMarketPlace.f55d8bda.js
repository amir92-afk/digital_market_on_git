document.addEventListener("DOMContentLoaded", ()=>{
    const productsGrid = document.getElementById("productsGrid");
    exports.createProduct = function(data) {
        const loading = productsGrid.querySelector(".loading");
        if (loading) loading.remove();
        //create Element
        const divproductsGrid = document.createElement("div");
        const product_card = document.createElement("div");
        const product_price = document.createElement("div");
        const h3 = document.createElement("h3");
        const p = document.createElement("p");
        const button = document.createElement("button");
        // Add Id
        divproductsGrid.id = "productsGrid";
        // Add Class
        button.classList.add("buy-btn");
        divproductsGrid.classList.add("products-grid");
        product_card.classList.add("product-card");
        product_price.classList.add("product-card");
        h3.classList.add("product-title");
        p.classList.add("product-description");
        // Add Value
        h3.textContent = data.title;
        p.textContent = data.description;
        product_price.textContent = data.price;
        button.textContent = "\u062C\u0632\u0650\u06CC\u06CC\u0627\u062A";
        // Append Child
        product_card.appendChild(h3);
        product_card.appendChild(p);
        product_card.appendChild(product_price);
        product_card.appendChild(button);
        divproductsGrid.appendChild(product_card);
        productsGrid.appendChild(divproductsGrid);
    };
});

//# sourceMappingURL=front-digitalMarketPlace.f55d8bda.js.map
