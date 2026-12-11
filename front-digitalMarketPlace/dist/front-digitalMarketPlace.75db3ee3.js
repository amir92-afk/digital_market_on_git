document.addEventListener("DOMContentLoaded", ()=>{
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");
    const logoutBtn = document.getElementById("logoutBtnnnn");
    main();
    registerBtn.addEventListener("click", ()=>{
        signUp();
    });
    loginBtn.addEventListener("click", ()=>{
        login();
    });
    logoutBtn.addEventListener("click", ()=>{
        logOut();
    });
});
function main() {
    fetch("http://127.0.0.1:8080/product/products", {
        method: "GET"
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        const user = JSON.parse(localStorage.getItem("user"));
        if (user !== null) {
            checkRoleforCreateproduct(user);
            document.getElementById("loginBtn").classList.add("hidden");
            document.getElementById("registerBtn").classList.add("hidden");
            document.getElementById("logoutBtnnnn").classList.remove("hidden");
        } else {
            document.getElementById("loginBtn").classList.remove("hidden");
            document.getElementById("registerBtn").classList.remove("hidden");
            document.getElementById("logoutBtnnnn").classList.add("hidden");
        }
        if (JSON.stringify(data) !== "{}") data.forEach((element)=>{});
        else checkLoading();
    });
}
function signUp() {
    document.getElementById("registerModal").classList.remove("hidden");
}
function login() {
    document.getElementById("loginModal").classList.remove("hidden");
}
function logOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    const user = JSON.parse(localStorage.getItem("user"));
    checkRoleforCreateproduct(user);
    main();
}

//# sourceMappingURL=front-digitalMarketPlace.75db3ee3.js.map
