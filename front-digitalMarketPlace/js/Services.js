export function checkLoading() {
  const productsGrid = document.getElementById("productsGrid");
  // <div class="loading">در حال بارگذاری...</div>
  const loading = productsGrid.querySelector(".loading");
  if (!loading) {
    productsGrid.innerHTML = "";
    const div = document.createElement("div");
    div.id = "loading";
    div.classList.add("loading");
    div.textContent = "در حال بارگذاری...";
    productsGrid.appendChild(div);
  }
}
export function checkRoleforCreateproduct(user) {
  if (user.role === "admin") {
    document.getElementById("newProduct").classList.remove("hidden");
  } else {
    document.getElementById("newProduct").classList.add("hidden");
  }
}
