document.addEventListener("DOMContentLoaded", ()=>{
    const productForm = document.getElementById("productForm");
    productForm.addEventListener("submit", (e)=>{
        e.preventDefault();
        newProduct();
    });
    function newProduct() {
        const user = JSON.parse(localStorage.getItem("user"));
        const title = document.getElementById("title").value;
        const price = document.getElementById("price").value;
        const category = document.getElementById("category").value;
        const description = document.getElementById("description").value;
        const sellerid = user.id;
        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("category", category);
        formData.append("description", description);
        formData.append("sellerid", sellerid);
        formData.append("image", document.getElementById("file").files[0]);
        fetch("http://127.0.0.1:8080/product/add-product", {
            method: "POST",
            body: formData
        }).then((res)=>{
            return res.json();
        }).then((data)=>{
            if (data.message === "ok") window.location.href = "/";
        });
    }
});

//# sourceMappingURL=front-digitalMarketPlace.6cff1815.js.map
