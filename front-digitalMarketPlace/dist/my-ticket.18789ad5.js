document.addEventListener("DOMContentLoaded", ()=>{
    getTickets();
});
function getTickets() {
    const user = JSON.parse(localStorage.getItem("user"));
    fetch(`http://127.0.0.1:8080/ticket/my-tickets/${user.id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res)=>res.json()).then((tickets)=>{
        createTickets(tickets);
    });
}
function createTickets(tickets) {
    //   <div class="ticket-user-card">
    //     <div class="ticket-user-info">
    //       <div class="ticket-user-title">مشکل در دانلود فایل قالب</div>
    //       <div class="ticket-user-meta">
    //         <span>📅 ۱۴۰۲/۰۱/۲۰</span>
    //         <span class="ticket-user-status answered">پاسخ داده شده</span>
    //         <span class="ticket-priority medium">اولویت: متوسط</span>
    //       </div>
    //       <div class="ticket-user-preview">
    //         در هنگام دانلود فایل خطای ۴۰۴ دریافت می‌کنم...
    //       </div>
    //     </div>
    //     <div class="ticket-user-actions">
    //       <button>مشاهده</button>
    //     </div>
    //   </div>
    const ticketsList = document.getElementById("ticketsList");
    ticketsList.innerHTML = "";
    tickets.forEach((ticket)=>{
        const div_ticket_user_card = document.createElement("div");
        const div_ticket_user_info = document.createElement("div");
        const div_ticket_user_title = document.createElement("div");
        const div_ticket_user_meta = document.createElement("div");
        const div_ticket_user_preview = document.createElement("div");
        const div_ticket_user_actions = document.createElement("div");
        const span_date = document.createElement("span");
        const span_ticket_user_status = document.createElement("span");
        const span_ticket_priority = document.createElement("span");
        const button = document.createElement("button");
        //Add class
        div_ticket_user_card.classList.add("ticket-user-card");
        div_ticket_user_info.classList.add("ticket-user-info");
        div_ticket_user_title.classList.add("ticket-user-title");
        div_ticket_user_meta.classList.add("ticket-user-meta");
        div_ticket_user_preview.classList.add("ticket-user-preview");
        div_ticket_user_actions.classList.add("ticket-user-actions");
        span_ticket_user_status.classList.add("ticket-user-status");
        span_ticket_priority.classList.add("ticket-priority");
        //Add id
        //check status
        if (ticket.status === "open") {
            span_ticket_user_status.classList.add("open");
            span_ticket_user_status.textContent = "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0627\u0633\u062E";
        } else if (ticket.status === "closed") {
            span_ticket_user_status.classList.add("closed");
            span_ticket_user_status.textContent = "\u0628\u0633\u062A\u0647 \u0634\u062F\u0647";
        } else if (ticket.status === "answered") {
            span_ticket_user_status.classList.add("answered");
            span_ticket_user_status.textContent = "\u067E\u0627\u0633\u062E \u062F\u0627\u062F\u0647 \u0634\u062F\u0647";
        }
        //check priority
        if (ticket.priority === "low") {
            span_ticket_priority.classList.add("low");
            span_ticket_priority.textContent = "\u0627\u0648\u0644\u0648\u06CC\u062A:\u06A9\u0645";
        } else if (ticket.priority === "medium") {
            span_ticket_priority.classList.add("medium");
            span_ticket_priority.textContent = "\u0627\u0648\u0644\u0648\u06CC\u062A:\u0645\u062A\u0648\u0633\u0637";
        } else if (ticket.priority === "high") {
            span_ticket_priority.classList.add("high");
            span_ticket_priority.textContent = "\u0627\u0648\u0644\u0648\u06CC\u062A:\u0632\u06CC\u0627\u062F";
        }
        //Add value
        div_ticket_user_title.textContent = ticket.title;
        span_date.textContent = ticket.createdAt.split("-")[0];
        div_ticket_user_preview.textContent = ticket.message;
        button.textContent = "\u0645\u0634\u0627\u0647\u062F\u0647";
        //Add Event
        button.addEventListener("click", ()=>{});
        //Append child
        div_ticket_user_meta.appendChild(span_date);
        div_ticket_user_meta.appendChild(span_ticket_user_status);
        div_ticket_user_meta.appendChild(span_ticket_priority);
        div_ticket_user_info.appendChild(div_ticket_user_title);
        div_ticket_user_info.appendChild(div_ticket_user_meta);
        div_ticket_user_info.appendChild(div_ticket_user_preview);
        div_ticket_user_actions.appendChild(button);
        div_ticket_user_card.appendChild(div_ticket_user_info);
        div_ticket_user_card.appendChild(div_ticket_user_actions);
        ticketsList.appendChild(div_ticket_user_card);
    });
}

//# sourceMappingURL=my-ticket.18789ad5.js.map
