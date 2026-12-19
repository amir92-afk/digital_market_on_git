const cors = require("cors");
const express = require("express");
const { initDatabase } = require("./Utils/syncDB");
const idempotency = require("./middleware/idempotency");
const app = express();
require("dotenv").config();

const mainRoute = require("./Route/main.route");
const authRoute = require("./Route/Auth.Route");
const usersRoute = require("./Route/Users.Route");
const productRoute = require("./Route/Product.Route");
const reviewRoute = require("./Route/Review.Route");
const ticketRoute = require("./Route/ticket.Route");

const isProduction = process.env.NODE_ENV === "production";
const jwtSecret = process.env.JWT_SECRET || "";

if (jwtSecret.length < 32 || jwtSecret === "generated_by_setup_script") {
  throw new Error("JWT_SECRET must be a unique random value of at least 32 characters.");
}

const merchantId = process.env.ZARINPAL_MERCHANT_ID || "";
if (isProduction && (!merchantId || merchantId.startsWith("replace_with_"))) {
  throw new Error("A real ZARINPAL_MERCHANT_ID must be configured in production.");
}

const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8080";
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:1234";
const configuredOrigins = process.env.CORS_ORIGINS || "";

if (isProduction) {
  if (!configuredOrigins.trim()) {
    throw new Error("CORS_ORIGINS must explicitly list the production frontend origin(s).");
  }
  for (const [key, value] of [["BACKEND_URL", backendUrl], ["FRONTEND_URL", frontendUrl]]) {
    if (new URL(value).protocol !== "https:") {
      throw new Error(`${key} must use HTTPS in production.`);
    }
  }
}

const allowedOrigins = (configuredOrigins || "http://localhost:1234,http://127.0.0.1:1234")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(idempotency);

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
    error: isProduction ? "Internal server error" : err.message,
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
