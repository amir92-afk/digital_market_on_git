const { User } = require("../Models");
const { Op } = require("sequelize");

async function getUsers(req, res, next) {
  try {
    const users = await User.findAll({
      where: { role: { [Op.ne]: "admin" } },
      attributes: { exclude: ["password"] },
      order: [["created_at", "DESC"]],
    });
    return res.json(users);
  } catch (error) {
    next(error);
  }
}

async function postdeleteUser(req, res, next) {
  try {
    const userId = Number(req.body.user);
    if (!Number.isInteger(userId)) return res.status(400).json({ message: "NOK", error: "Invalid user id" });
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "NOK", error: "User not found" });
    if (user.id === req.user.id || user.role === "admin") return res.status(403).json({ message: "NOK", error: "This account cannot be deleted here" });
    await user.destroy();
    return res.json({ message: "ok" });
  } catch (error) {
    next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ["password"] } });
    if (!user) return res.status(404).json({ message: "NOK", error: "User not found" });
    return res.json(user);
  } catch (error) {
    next(error);
  }
}

async function getEditRole(req, res, next) {
  try {
    const { role } = req.body;
    if (!["user", "seller"].includes(role)) return res.status(400).json({ message: "NOK", error: "Invalid role" });
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "NOK", error: "User not found" });
    if (user.role === "admin") return res.status(403).json({ message: "NOK", error: "Admin role cannot be changed here" });
    await user.update({ role });
    return res.json({ message: "ok" });
  } catch (error) {
    next(error);
  }
}

module.exports = { getUsers, postdeleteUser, getUserById, getEditRole };
