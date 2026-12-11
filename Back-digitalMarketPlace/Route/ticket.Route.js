const express = require("express");
const router = express.Router();
const ticketController = require("../Controller/ticket.Controller");
const { authenticate } = require("../middleware/auth");

router.use(authenticate);
router.post("/new-ticket", ticketController.postNewTicket);
router.get("/my-tickets", ticketController.getMyTicket);
router.get("/my-tickets/:userId", ticketController.getMyTicket);

module.exports = router;
