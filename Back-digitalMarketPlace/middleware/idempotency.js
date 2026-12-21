const crypto = require("crypto");
const { IdempotencyRequest } = require("../Models");

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const KEY_PATTERN = /^[A-Za-z0-9._:-]{16,128}$/;
const PROCESSING_TIMEOUT_MS = 10 * 60 * 1000;

function createRequestHash(req) {
  const payload = JSON.stringify(req.body || {});
  return crypto
    .createHash("sha256")
    .update(req.method + "\n" + req.originalUrl + "\n" + payload)
    .digest("hex");
}

async function idempotency(req, res, next) {
  if (SAFE_METHODS.has(req.method)) return next();

  const key = req.get("Idempotency-Key");
  if (!key || !KEY_PATTERN.test(key)) {
    return res.status(400).json({
      message: "NOK",
      error: "A valid Idempotency-Key header is required for this request",
    });
  }

  const requestHash = createRequestHash(req);
  let record;

  try {
    try {
      record = await IdempotencyRequest.create({
        key,
        request_hash: requestHash,
        state: "processing",
      });
    } catch (error) {
      if (error.name !== "SequelizeUniqueConstraintError" && error.name !== "SequelizePrimaryKeyConstraintError") {
        throw error;
      }

      record = await IdempotencyRequest.findByPk(key);
      if (!record) throw error;

      if (record.request_hash !== requestHash) {
        return res.status(409).json({
          message: "NOK",
          error: "This idempotency key was already used for a different request",
        });
      }

      if (record.state === "completed") {
        if (record.content_type) res.set("Content-Type", record.content_type);
        return res.status(record.status_code || 200).send(record.response_body || "");
      }

      const age = Date.now() - new Date(record.createdAt).getTime();
      if (age > PROCESSING_TIMEOUT_MS) {
        await record.destroy();
        record = await IdempotencyRequest.create({
          key,
          request_hash: requestHash,
          state: "processing",
        });
      } else {
        res.set("Retry-After", "2");
        return res.status(409).json({
          message: "NOK",
          error: "An identical request is already being processed",
        });
      }
    }

    const originalSend = res.send.bind(res);
    let responseSaved = false;

    res.send = function (body) {
      if (responseSaved) return originalSend(body);
      responseSaved = true;

      const responseBody = body === undefined || body === null
        ? ""
        : Buffer.isBuffer(body)
          ? body.toString("base64")
          : String(body);

      record.update({
        state: "completed",
        status_code: res.statusCode,
        content_type: res.get("Content-Type") || "application/json",
        response_body: responseBody,
      }).then(
        () => originalSend(body),
        () => originalSend(body),
      );

      return res;
    };

    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = idempotency;
