const { User } = require("../Models");
const { Op } = require("sequelize");
async function getUsers(req, res, next) {
  try {
    const users = await User.findAll({ where: { role: { [Op.ne]: "admin" } } });
    if (!users) {
      throw new Error("users is empty");
    }
    res.json(users);
  } catch (error) {
    console.log(error);
  }
}
async function postdeleteUser(req, res, next) {
  try {
    const user = req.body.user;
    if (!user) {
      throw new Error("user is empty");
    }
    const delete_user = await User.findByPk(user);
    const result = await delete_user.destroy();
    if (!result) {
      throw new Error("user delete nashod");
    }
    console.log(result);
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function getUserById(req, res, next) {
  try {
    const userId = req.params.id;
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error("user not found");
    }
    res.json(user);
  } catch (error) {
    console.log(error);
  }
}
async function getEditRole(req, res, next) {
  try {
    const userId = req.params.id;
    const newRole = req.body.role;

    const oldUser = await User.findByPk(userId);
    console.log(oldUser);

    const result = await oldUser.update({ role: newRole });

    if (!result) {
      throw new Error("update failed");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
module.exports = { getUsers, postdeleteUser, getUserById, getEditRole };
