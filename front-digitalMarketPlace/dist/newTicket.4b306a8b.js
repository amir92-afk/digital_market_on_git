document.addEventListener("DOMContentLoaded", ()=>{
    const form = document.getElementById("ticketForm");
    form.addEventListener("submit", (e)=>{
        e.preventDefault();
        newTicket();
    });
});
function newTicket() {
    const priority = document.getElementById("priority").value;
    const title = document.getElementById("title").value;
    const message = document.getElementById("message").value;
    const user = JSON.parse(localStorage.getItem("user"));
    fetch("http://127.0.0.1:8080/ticket/new-ticket", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            priority,
            message,
            userId: user.id
        })
    }).then((res)=>res.json()).then((data)=>{
        if (data.message === "ok") window.location.href = "my-ticket.html";
    });
}

//# sourceMappingURL=newTicket.4b306a8b.js.map
