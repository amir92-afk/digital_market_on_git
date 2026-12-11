const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const authController = require("../Controller/Auth.Controller");

router.post(
  "/signup",
  body("name").trim().isLength({ min: 2, max: 100 }).withMessage("Name must be between 2 and 100 characters"),
  body("email").trim().isEmail().normalizeEmail().withMessage("Invalid email"),
  body("password").isString().isLength({ min: 8, max: 128 }).withMessage("Password must be at least 8 characters"),
  authController.postSignup,
);

router.post(
  "/login",
  body("email").trim().isEmail().normalizeEmail().withMessage("Invalid email"),
  body("password").isString().notEmpty().withMessage("Password is required"),
  authController.postLogin,
);

module.exports = router;
