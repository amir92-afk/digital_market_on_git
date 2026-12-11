const { User } = require("../Models");
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const { getJwtSecret } = require("../middleware/auth");

async function postSignup(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ message: "NOK", errors: errors.array() });

    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = req.body.password;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(409).json({ message: "NOK", error: "Email is already registered" });

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashedPassword, role: "user" });
    return res.status(201).json({
      message: "ok",
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") return res.status(409).json({ message: "NOK", error: "Email is already registered" });
    next(error);
  }
}

async function postLogin(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ message: "NOK", errors: errors.array() });

    const email = String(req.body.email || "").trim().toLowerCase();
    const { password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "NOK", error: "Invalid email or password" });
    }

    const token = JWT.sign(
      { userId: String(user.id) },
      getJwtSecret(),
      { algorithm: "HS256", expiresIn: "2h", issuer: "digital-marketplace", audience: "digital-marketplace-client" },
    );

    return res.json({
      message: "ok",
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token,
      expiresIn: 7200,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { postSignup, postLogin };
