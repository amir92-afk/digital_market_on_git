const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadRoot = path.resolve(__dirname, "..", "uploads");
const stagingRoot = path.join(uploadRoot, ".staging");
const allowedExtensions = new Set([".pdf", ".png", ".jpg", ".jpeg", ".zip", ".rar", ".mp4"]);

fs.mkdirSync(stagingRoot, { recursive: true });

function detectFileType(buffer) {
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-") return ".pdf";
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return ".png";
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return ".jpg";
  if (buffer.length >= 4 && buffer[0] === 0x50 && buffer[1] === 0x4b && ((buffer[2] === 0x03 && buffer[3] === 0x04) || (buffer[2] === 0x05 && buffer[3] === 0x06) || (buffer[2] === 0x07 && buffer[3] === 0x08))) return ".zip";
  if (buffer.length >= 7 && buffer.subarray(0, 7).equals(Buffer.from([0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x00]))) return ".rar";
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x01, 0x00]))) return ".rar";
  if (buffer.length >= 12 && buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buffer.subarray(8, 12).toString("ascii");
    if (["isom", "iso2", "mp41", "mp42", "avc1", "M4V ", "MSNV", "3gp4", "3gp5", "dash"].includes(brand)) return ".mp4";
  }
  return null;
}

const storage = multer.diskStorage({
  destination: stagingRoot,
  filename: (req, file, callback) => callback(null, crypto.randomBytes(24).toString("hex")),
});

const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024,
    files: 1,
    fields: 20,
    parts: 21,
  },
  fileFilter: (req, file, callback) => {
    const extension = path.extname(file.originalname || "").toLowerCase();
    if (!allowedExtensions.has(extension)) {
      const error = new Error("Unsupported file extension");
      error.status = 400;
      return callback(error);
    }
    return callback(null, true);
  },
});

function resolveStoredPath(filePath) {
  if (!filePath || typeof filePath !== "string") return null;
  const normalized = filePath.replace(/^uploads[\\/]+uploads[\\/]+/, "uploads/");
  const candidate = path.isAbsolute(normalized)
    ? path.resolve(normalized)
    : path.resolve(__dirname, "..", normalized);
  const rootPrefix = uploadRoot + path.sep;
  return candidate.startsWith(rootPrefix) ? candidate : null;
}

async function removeUploadedFile(filePath) {
  const fullPath = resolveStoredPath(filePath);
  if (!fullPath) return;
  try {
    await fs.promises.unlink(fullPath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

async function validateStoredFile(filePath) {
  const fullPath = resolveStoredPath(filePath);
  if (!fullPath) return false;
  let handle;
  try {
    handle = await fs.promises.open(fullPath, "r");
    const header = Buffer.alloc(16);
    const { bytesRead } = await handle.read(header, 0, header.length, 0);
    const actualExtension = detectFileType(header.subarray(0, bytesRead));
    const declaredExtension = path.extname(fullPath).toLowerCase();
    return actualExtension === declaredExtension ||
      (actualExtension === ".jpg" && declaredExtension === ".jpeg");
  } catch (error) {
    return false;
  } finally {
    if (handle) await handle.close().catch(() => {});
  }
}

function uploadProductFile(req, res, next) {
  upload.single("file")(req, res, async (uploadError) => {
    if (uploadError) {
      const status = uploadError.code === "LIMIT_FILE_SIZE" ? 413 : uploadError.status || 400;
      return res.status(status).json({
        message: "NOK",
        error: uploadError.code === "LIMIT_FILE_SIZE" ? "File exceeds the 100 MB limit" : uploadError.message,
      });
    }

    if (!req.file) return next();

    const stagedPath = req.file.path;
    let handle;
    try {
      handle = await fs.promises.open(stagedPath, "r");
      const header = Buffer.alloc(16);
      const { bytesRead } = await handle.read(header, 0, header.length, 0);
      await handle.close();
      handle = null;

      const actualExtension = detectFileType(header.subarray(0, bytesRead));
      const declaredExtension = path.extname(req.file.originalname || "").toLowerCase();
      const extensionsMatch = actualExtension === declaredExtension ||
        (actualExtension === ".jpg" && declaredExtension === ".jpeg");

      if (!extensionsMatch) {
        await fs.promises.unlink(stagedPath);
        req.file = null;
        return res.status(400).json({ message: "NOK", error: "File content does not match its extension or is unsupported" });
      }

      const finalName = crypto.randomUUID() + actualExtension;
      const finalPath = path.join(uploadRoot, finalName);
      await fs.promises.rename(stagedPath, finalPath);
      req.file.filename = finalName;
      req.file.path = path.join("uploads", finalName);
      req.file.detectedExtension = actualExtension;
      return next();
    } catch (error) {
      if (handle) await handle.close().catch(() => {});
      await fs.promises.unlink(stagedPath).catch(() => {});
      req.file = null;
      return next(error);
    }
  });
}

module.exports = {
  uploadProductFile,
  detectFileType,
  resolveStoredPath,
  removeUploadedFile,
  validateStoredFile,
};
