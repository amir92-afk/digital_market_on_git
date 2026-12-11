const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const backendRoot = path.resolve(__dirname, "..");
const examplePath = path.join(backendRoot, ".env.example");
const envPath = path.join(backendRoot, ".env");

if (fs.existsSync(envPath) && !process.argv.includes("--force")) {
  console.error(".env already exists. It was left unchanged. Use --force only if you intend to replace it.");
  process.exit(1);
}

if (!fs.existsSync(examplePath)) {
  console.error(".env.example was not found.");
  process.exit(1);
}

const jwtSecret = crypto.randomBytes(48).toString("hex");
const template = fs.readFileSync(examplePath, "utf8");
const configured = template.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${jwtSecret}`);

fs.writeFileSync(envPath, configured, { mode: 0o600 });
console.log("Created Back-digitalMarketPlace/.env with a fresh random JWT_SECRET.");
console.log("Before starting the server, set DB_PASSWORD and ZARINPAL_MERCHANT_ID in .env.");
