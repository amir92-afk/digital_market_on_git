const express = require("express");
const router = express.Router();
const productController = require("../Controller/Product.Controller");
const { uploadProductFile } = require("../Utils/fileUpload");
const { authenticate, authorize } = require("../middleware/auth");
const { Json } = require("sequelize/lib/utils");

router.get("/products", productController.getAllProducts);
router.get("/product/:id", productController.getProductById);
router.get("/checkpayment", productController.checkpayment);
router.get("/payment-result/:authority", authenticate, productController.getPaymentResult);

router.post("/payment", authenticate, productController.doPayment);
router.post("/create-order", authenticate, productController.postCreateOrder);
router.post("/checkOrder", authenticate, productController.checkOrder);
router.post("/getDownload", authenticate, productController.getDownload);
router.get("/my-orders", authenticate, productController.getMyOrders);
router.get("/download/:orderId", authenticate, productController.download);
router.get("/dd/:prodId", authenticate, (req, res, next) => {
  req.params.orderId = req.params.prodId;
  return productController.download(req, res, next);
});

router.post("/add-product", authenticate, authorize("seller", "admin"), uploadProductFile, productController.createProduct);
router.get("/sellerProduct", authenticate, authorize("seller", "admin"), productController.getSellerProduct);
router.get("/sellerProduct/:id", authenticate, authorize("seller", "admin"), productController.getSellerProduct);
router.post("/sellerProduct", authenticate, authorize("seller", "admin"), productController.postProductSeller);
router.post("/edit-product-seller", authenticate, authorize("seller"), uploadProductFile, productController.postEditProductSeller);
router.post("/seller-sales", authenticate, authorize("seller"), productController.postSellerSales);
router.post("/user-balance", authenticate, authorize("seller"), productController.postSellerBalance);

router.post("/adminProduct", authenticate, authorize("admin"), productController.postProductAdmin);
router.post("/updateStatusAdmin", authenticate, authorize("admin"), productController.updateStatusAdmin);
router.get("/getAllProductAdmin", authenticate, authorize("admin"), productController.getAllProductAdmin);
router.patch("/inactive/:prodId", authenticate, authorize("admin"), productController.getProdInactive);
router.post("/edit-product", authenticate, authorize("admin"), uploadProductFile, productController.postEditProduct);
router.delete("/delete-product/:id", authenticate, authorize("seller", "admin"), productController.deleteProduct);

module.exports = router;
