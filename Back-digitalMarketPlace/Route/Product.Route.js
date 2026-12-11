const express = require("express");
const router = express.Router();
const productController = require("../Controller/Product.Controller");
const path = require("path");
const multer = require("multer");
const { Product, Order } = require("../Models");
const { authenticate, authorize } = require("../middleware/auth");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const originalName = Buffer.from(file.originalname, "latin1").toString("utf8");
    const ext = path.extname(originalName);
    const base = path.basename(originalName, ext).replace(/[/\\:*?"<>|]/g, "");
    cb(null, `${base}-${Date.now()}${ext}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.originalname || !path.extname(file.originalname)) return cb(new Error("Invalid file"));
    cb(null, true);
  },
});

// Public catalog
router.get("/products", productController.getAllProducts);
router.get("/product/:id", productController.getProductById);
router.get("/checkpayment", productController.checkpayment);

// Authenticated customer actions
router.post("/payment", authenticate, productController.doPayment);
router.post("/create-order", authenticate, productController.postCreateOrder);
router.post("/checkOrder", authenticate, productController.checkOrder);
router.post("/getDownload", authenticate, productController.getDownload);
router.get("/my-orders", authenticate, productController.getMyOrders);
router.get("/download/:orderId", authenticate, productController.download);
router.get("/dd/:prodId", authenticate, async (req, res, next) => {
  try {
    const order = await Order.findOne({
      where: { product_id: req.params.prodId, buyer_id: req.user.id, status: "paid" },
      include: [{ model: Product, as: "product" }],
    });
    if (!order || !order.product) return res.status(403).json({ message: "forbidden" });
    let filePath = order.product.file_path.replace(/^uploads[\\/]uploads[\\/]/, "uploads/");
    const fullPath = path.resolve(__dirname, "..", filePath);
    const uploadsRoot = path.resolve(__dirname, "..", "uploads") + path.sep;
    if (!fullPath.startsWith(uploadsRoot)) return res.status(403).json({ message: "forbidden" });
    return res.download(fullPath);
  } catch (error) {
    next(error);
  }
});

// Seller product operations: identity comes only from the verified token.
router.post("/add-product", authenticate, authorize("seller", "admin"), upload.single("file"), productController.createProduct);
router.get("/sellerProduct", authenticate, authorize("seller", "admin"), productController.getSellerProduct);
router.get("/sellerProduct/:id", authenticate, authorize("seller", "admin"), productController.getSellerProduct);
router.post("/sellerProduct", authenticate, authorize("seller", "admin"), productController.postProductSeller);
router.post("/edit-product-seller", authenticate, authorize("seller"), upload.single("file"), productController.postEditProductSeller);
router.post("/seller-sales", authenticate, authorize("seller"), productController.postSellerSales);
router.post("/user-balance", authenticate, authorize("seller"), productController.postSellerBalance);

// Admin-only moderation and management
router.post("/adminProduct", authenticate, authorize("admin"), productController.postProductAdmin);
router.post("/updateStatusAdmin", authenticate, authorize("admin"), productController.updateStatusAdmin);
router.get("/getAllProductAdmin", authenticate, authorize("admin"), productController.getAllProductAdmin);
router.patch("/inactive/:prodId", authenticate, authorize("admin"), productController.getProdInactive);
router.post("/edit-product", authenticate, authorize("admin"), upload.single("file"), productController.postEditProduct);
router.delete("/delete-product/:id", authenticate, authorize("seller", "admin"), productController.deleteProduct);

module.exports = router;
