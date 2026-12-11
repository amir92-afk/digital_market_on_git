const express = require("express");
const router = express.Router();
const ticketController = require("../Controller/ticket.Controller");
router.post("/new-ticket", ticketController.postNewTicket);
router.get("/my-tickets/:userId", ticketController.getMyTicket);
module.exports = router;
