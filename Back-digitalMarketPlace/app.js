const cors = require("cors");

const express = require("express");
const { initDatabase } = require("./Utils/syncDB");
const app = express();
// const body_parser=require('');
const mainRoute = require("./Route/main.route");
const authRoute = require("./Route/Auth.Route");
const UsersRoute = require("./Route/Users.Route");
const productRoute = require("./Route/Product.Route");
const reviewRoute = require("./Route/Review.Route");
const ticketRoute = require("./Route/ticket.Route");
require("dotenv").config();

app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection:", reason);
  console.error("Stack trace:", reason.stack);
});
app.use("/", mainRoute);
app.use("/auth", authRoute);
app.use("/product", productRoute);
app.use("/user", UsersRoute);
app.use("/review", reviewRoute);
app.use("/ticket", ticketRoute);
initDatabase().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`🚀 server active on port :${process.env.PORT} `);
  });
});
