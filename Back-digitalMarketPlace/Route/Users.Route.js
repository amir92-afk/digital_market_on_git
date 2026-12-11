const express = require("express");
const router = express.Router();
const UserController = require("../Controller/Users.Controller");
const { authenticate, authorize } = require("../middleware/auth");

router.use(authenticate, authorize("admin"));
router.get("/users", UserController.getUsers);
router.post("/edit-role", UserController.postdeleteUser);
router.get("/getuser/:id", UserController.getUserById);
router.post("/edit-role/:id", UserController.getEditRole);

module.exports = router;
