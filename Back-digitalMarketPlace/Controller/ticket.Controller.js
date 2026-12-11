const { Ticket } = require("../Models");

async function postNewTicket(req, res, next) {
  try {
    const { title, message, priority } = req.body;
    if (!title || !message || !["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({ message: "NOK", error: "Invalid ticket data" });
    }
    await Ticket.create({ title, message, priority, user_id: req.user.id });
    return res.status(201).json({ message: "ok" });
  } catch (error) {
    next(error);
  }
}

async function getMyTicket(req, res, next) {
  try {
    const tickets = await Ticket.findAll({ where: { user_id: req.user.id }, order: [["created_at", "DESC"]] });
    return res.json(tickets);
  } catch (error) {
    next(error);
  }
}

module.exports = { postNewTicket, getMyTicket };
