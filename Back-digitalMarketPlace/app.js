const cors = require("cors");
const express = require("express");
const { initDatabase } = require("./Utils/syncDB");
const app = express();
require("dotenv").config();

const mainRoute = require("./Route/main.route");
const authRoute = require("./Route/Auth.Route");
const usersRoute = require("./Route/Users.Route");
const productRoute = require("./Route/Product.Route");
const reviewRoute = require("./Route/Review.Route");
const ticketRoute = require("./Route/ticket.Route");

if (process.env.NODE_ENV === "production" && !process.env.ZARINPAL_MERCHANT_ID) {
  throw new Error("ZARINPAL_MERCHANT_ID must be configured in production.");
}

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET is missing or too short. Set a random secret of at least 32 characters.");
}

const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:1234,http://127.0.0.1:1234").split(",").map((origin) => origin.trim()).filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/", mainRoute);
app.use("/auth", authRoute);
app.use("/product", productRoute);
app.use("/user", usersRoute);
app.use("/review", reviewRoute);
app.use("/ticket", ticketRoute);

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  return res.status(err.status || 500).json({
    message: "NOK",
    error: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

initDatabase()
  .then(() => {
    app.listen(process.env.PORT || 8080, () => {
      console.log(`Server active on port ${process.env.PORT || 8080}`);
    });
  })
  .catch((error) => {
    console.error("Database initialization failed:", error);
    process.exit(1);
  });
