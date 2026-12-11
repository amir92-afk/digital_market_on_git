const { Ticket } = require("../Models");
async function postNewTicket(req, res, next) {
  try {
    const { title, message, priority, userId } = req.body;
    const result = await Ticket.create({
      title,
      message,
      priority,
      user_id: userId,
    });
    if (!result) {
      throw new Error("create icket failed");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function getMyTicket(req, res, next) {
  try {
    const userId = req.params.userId;
    const tickets = await Ticket.findAll({ where: { user_id: userId } });
    if (!tickets) {
      throw new Error("there is no ticket for user");
    }
    const final = tickets.map((ticket) => ticket.get({ plain: true }));
    res.json(final);
  } catch (error) {
    console.log(error);
  }
}
module.exports = { postNewTicket, getMyTicket };
