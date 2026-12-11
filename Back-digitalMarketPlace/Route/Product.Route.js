const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const productController = require("../Controller/Product.Controller");
const iconv = require("iconv-lite");
const path = require("path");
const multer = require("multer");
const { Product } = require("../Models");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    // گرفتن نام اصلی فایل (رفع مشکل فارسی)
    const originalName = Buffer.from(file.originalname, "latin1").toString(
      "utf8",
    );
    // جدا کردن اسم از پسوند
    const ext = path.extname(originalName);
    const nameWithoutExt = originalName.replace(ext, "");
    // حذف کاراکترهای مشکل‌دار (فقط برای امنیت)
    const cleanName = nameWithoutExt.replace(/[/\\:*?"<>|]/g, "");
    // ساخت نام نهایی: اسم اصلی + تایم‌استمپ + پسوند
    const finalName = cleanName + "-" + Date.now() + ext;
    cb(null, finalName);
  },
});
const upload = multer({ storage: storage });
router.post(
  "/add-product",
  upload.single("file"),
  productController.createProduct,
);
router.get("/products", productController.getAllProducts);
router.get("/product/:id", productController.getProductById);
router.post(
  "/edit-product",
  upload.single("file"),
  productController.postEditProduct,
);
router.get("/delete-product/:id", productController.deleteProduct);
router.post("/payment", productController.doPayment);
router.get("/checkpayment", productController.checkpayment);
router.post("/create-order", productController.postCreateOrder);
router.get("/download/:orderId", productController.download);
router.post("/getDownload", productController.getDownload);
router.get("/dd/:prodId", async (req, res) => {
  const product = await Product.findByPk(req.params.prodId);
  // const file_path = path.join(__dirname, "..", "uploads", product.file_path);
  // res.download(file_path);
  // قبل از res.download، مسیر را اصلاح کن
  let filePath = product.file_path; // این مقدار از دیتابیس می‌آید

  // حذف تکرار uploads (اگر وجود دارد)
  filePath = filePath.replace(/^uploads[\\/]uploads[\\/]/, "uploads/");

  // ساخت مسیر کامل
  const fullPath = path.join(__dirname, "..", filePath);

  // حالا fullPath را به res.download بده
  res.download(fullPath);
});
router.post("/checkOrder", productController.checkOrder);
router.get("/sellerProduct/:id", productController.getSellerProduct);
router.post("/adminProduct", productController.postProductAdmin);
router.post("/updateStatusAdmin", productController.updateStatusAdmin);
router.get("/getAllProductAdmin", productController.getAllProductAdmin);
router.get("/inactive/:prodId", productController.getProdInactive);
router.post("/sellerProduct", productController.postProductSeller);
router.post(
  "/edit-product-seller",
  upload.single("file"),
  productController.postEditProductSeller,
);
router.post("/seller-sales", productController.postSellerSales);
router.post("/user-balance", productController.postSellerBalance);
module.exports = router;
