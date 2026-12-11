const productsGrid = document.getElementById("productsGrid");
function checkLoading() {
    // <div class="loading">در حال بارگذاری...</div>
    const loading = productsGrid.querySelector(".loading");
    if (loading) ;
    else {
        const div = document.createElement("div");
        div.id = "loading";
        div.classList.add("loading");
        div.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC...";
        productsGrid.appendChild(div);
    }
}
function checkRoleforCreateproduct(user) {
    if (user && user.role === "admin") document.getElementById("newProduct").classList.remove("hidden");
    else document.getElementById("newProduct").classList.add("hidden");
}

//# sourceMappingURL=front-digitalMarketPlace.95f10a6e.js.map
