const jwt = require("jsonwebtoken");
const { User } = require("../Models");

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must be configured and contain at least 32 characters");
  return secret;
}

async function authenticate(req, res, next) {
  try {
    const [scheme, token] = String(req.headers.authorization || "").split(" ");
    if (scheme !== "Bearer" || !token) return res.status(401).json({ message: "unauthorized", error: "Authentication token is required" });
    const payload = jwt.verify(token, getJwtSecret(), {
      algorithms: ["HS256"],
      issuer: "digital-marketplace",
      audience: "digital-marketplace-client",
    });
    if (!payload.userId) return res.status(401).json({ message: "unauthorized", error: "Invalid token payload" });
    const user = await User.findByPk(payload.userId, { attributes: ["id", "name", "email", "role"] });
    if (!user) return res.status(401).json({ message: "unauthorized", error: "User no longer exists" });
    req.user = user;
    next();
  } catch (error) {
    if (["TokenExpiredError", "JsonWebTokenError", "NotBeforeError"].includes(error.name)) {
      return res.status(401).json({ message: "unauthorized", error: "Invalid or expired token" });
    }
    next(error);
  }
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "unauthorized" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: "forbidden", error: "Insufficient permissions" });
    next();
  };
}

module.exports = { authenticate, authorize, getJwtSecret };
