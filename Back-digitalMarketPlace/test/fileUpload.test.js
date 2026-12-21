const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const { detectFileType, resolveStoredPath, validateStoredFile } = require("../Utils/fileUpload");

test("detects supported file signatures", () => {
  const mp4 = Buffer.alloc(16);
  mp4.write("ftyp", 4, "ascii");
  mp4.write("isom", 8, "ascii");

  const cases = [
    [Buffer.from("%PDF-1.7"), ".pdf"],
    [Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), ".png"],
    [Buffer.from([0xff, 0xd8, 0xff, 0xe0]), ".jpg"],
    [Buffer.from([0x50, 0x4b, 0x03, 0x04]), ".zip"],
    [Buffer.from([0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x00]), ".rar"],
    [Buffer.from([0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x01, 0x00]), ".rar"],
    [mp4, ".mp4"],
  ];

  for (const [buffer, expected] of cases) {
    assert.equal(detectFileType(buffer), expected);
  }

  assert.equal(detectFileType(Buffer.from("not a supported file")), null);
});

test("rejects paths outside the upload directory", () => {
  assert.equal(resolveStoredPath("uploads/sample.pdf"), path.resolve(__dirname, "..", "uploads", "sample.pdf"));
  assert.equal(resolveStoredPath("uploads/../../outside.pdf"), null);
  assert.equal(resolveStoredPath("../uploads_evil/sample.pdf"), null);
  assert.equal(resolveStoredPath(""), null);
});

test("validates existing files by their content signature", async () => {
  const uploadsRoot = path.resolve(__dirname, "..", "uploads");
  const validName = crypto.randomUUID() + ".pdf";
  const invalidName = crypto.randomUUID() + ".pdf";
  const validPath = path.join(uploadsRoot, validName);
  const invalidPath = path.join(uploadsRoot, invalidName);

  try {
    await fs.writeFile(validPath, Buffer.from("%PDF-1.7"));
    await fs.writeFile(invalidPath, Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    assert.equal(await validateStoredFile(path.join("uploads", validName)), true);
    assert.equal(await validateStoredFile(path.join("uploads", invalidName)), false);
  } finally {
    await fs.unlink(validPath).catch(() => {});
    await fs.unlink(invalidPath).catch(() => {});
  }
});
