document.addEventListener("DOMContentLoaded", ()=>{
    getEditProduct();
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
        console.log(data);
        document.getElementById('productId').value = data.id;
    });
}

//# sourceMappingURL=edit-product.38f8df68.js.map
