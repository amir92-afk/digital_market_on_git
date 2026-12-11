document.addEventListener("DOMContentLoaded", ()=>{
    getEditProduct();
    document.getElementById("editForm").addEventListener("submit", (e)=>{
        const urlParams = new URLSearchParams(window.location.search);
        const isSeller = urlParams.get("seller");
        e.preventDefault();
        if (!isSeller) postEditProduct();
        if (isSeller) postEditProductSeller();
    });
});
function getEditProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id");
    fetch(`http://127.0.0.1:8080/product/product/${productId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        const id = document.getElementById("productId");
        id.textContent = data.id;
        const title = document.getElementById("title");
        title.value = data.title;
        const category = document.getElementById("category");
        category.value = data.category;
        const price = document.getElementById("price");
        price.value = data.price;
        const description = document.getElementById("description");
        description.value = data.description;
    });
}
function postEditProduct() {
    const id = document.getElementById("productId").textContent;
    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;
    const description = document.getElementById("description").value;
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("id", id);
    formData.append("file", document.getElementById("file").files[0]);
    fetch("http://127.0.0.1:8080/product/edit-product", {
        method: "POST",
        body: formData
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        console.log(data);
        if (data.message === "ok") window.location.href = "/";
    });
}
function postEditProductSeller() {
    const id = document.getElementById("productId").textContent;
    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;
    const description = document.getElementById("description").value;
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("id", id);
    formData.append("file", document.getElementById("file").files[0]);
    fetch("http://127.0.0.1:8080/product/edit-product-seller", {
        method: "POST",
        body: formData
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        console.log(data);
        if (data.message === "ok") window.location.href = "/";
    });
}

//# sourceMappingURL=edit-product.be91e6e0.js.map
