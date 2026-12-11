const { User } = require("../Models");
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
async function postSignup(req, res, next) {
  try {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(422).json({
        message: "NOK",
        err: "Validation faild, your entered data is invalid",
        errors: error.array(),
      });
    }
    const { name, email, password } = req.body;
    const HashedPassword = await bcrypt.hash(password, 10);
    newUser = {
      name: name,
      email: email,
      password: HashedPassword,
    };
    const result = await User.create(newUser);
    res.json({ ...result.toJSON(), message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function postLogin(req, res, next) {
  try {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(422).json({
        message: "NOK",
        err: "Validation faild, your entered data is invalid",
        errors: error.array(),
      });
    }
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user.toJSON()) {
      throw new Error("User not Found ");
    }
    const isEqual = await bcrypt.compare(password, user.password);
    if (!isEqual) {
      throw new Error("inCorrect password");
    }

    const token = JWT.sign(
      { email: user.email, userId: user.id.toString() },
      "amirhoseinInthehouse",
      { expiresIn: "10h" },
    );
    res.json({ user, message: "ok", token });
  } catch (error) {
    console.log(error);
  }
}
module.exports = {
  postSignup,
  postLogin,
};
