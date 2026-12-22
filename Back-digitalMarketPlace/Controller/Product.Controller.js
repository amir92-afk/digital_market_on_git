const { Product, User, Order, sequelize } = require("../Models");
const path = require("path");
const { resolveStoredPath, removeUploadedFile, validateStoredFile } = require("../Utils/fileUpload");
const { Op } = require("sequelize");
const ZarinpalCheckout = require("zarinpal-checkout");
const { log } = require("console");

const zarinapl = ZarinpalCheckout.create(
  process.env.ZARINPAL_MERCHANT_ID || "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  process.env.NODE_ENV !== "production",
);
const FRONTEND_URL = (process.env.FRONTEND_URL || "http://localhost:1234").replace(/\/+$/, "");
const BACKEND_URL = (process.env.BACKEND_URL || "http://127.0.0.1:8080").replace(/\/+$/, "");

function safeUploadPath(filePath) {
  return resolveStoredPath(filePath);
}

async function createProduct(req, res, next) {
  try {
    const { title, description, price, category } = req.body;
    if (!req.file) return res.status(400).json({ message: "NOK", error: "Product file is required" });
    const parsedPrice = Number(price);
    if (!title || !Number.isSafeInteger(parsedPrice) || parsedPrice <= 0) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(400).json({ message: "NOK", error: "Invalid product data" });
    }
    const result = await Product.create({
      title: String(title).trim(), description, price: parsedPrice, category,
      seller_id: req.user.id, file_path: req.file.path, file_size: String(req.file.size),
    });
    return res.status(201).json({ message: "ok", id: result.id });
  } catch (error) {
    if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
    next(error);
  }
}

async function getAllProducts(req, res, next) {
  try {
    const products = await Product.findAll({ where: { deletedAt: null, status: "active" }, attributes: { exclude: ["file_path"] }, raw: true });
    return res.json(products);
  } catch (error) { next(error); }
}

async function getProductById(req, res, next) {
  try {
    const product = await Product.findOne({
      where: { id: req.params.id, deletedAt: null, status: "active" },
      attributes: { exclude: ["file_path"] },
      include: [{ model: User, as: "seller", attributes: ["id", "name"] }],
    });
    if (!product) return res.status(404).json({ message: "NOK", error: "Product not found" });
    return res.json(product.get({ plain: true }));
  } catch (error) { next(error); }
}

async function postEditProduct(req, res, next) {
  try {
    const { id, title, price, description, category } = req.body;
    const product = await Product.findByPk(id);
    if (!product || product.deletedAt) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(404).json({ message: "NOK", error: "Product not found" });
    }
    if (req.user.role !== "admin" && String(product.seller_id) !== String(req.user.id)) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(403).json({ message: "forbidden" });
    }
    const parsedPrice = Number(price);
    if (!title || !Number.isSafeInteger(parsedPrice) || parsedPrice <= 0) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(400).json({ message: "NOK", error: "Invalid product data" });
    }
    const previousFilePath = product.file_path;
    const changes = { title: String(title).trim(), price: parsedPrice, description, category };
    if (req.file) { changes.file_path = req.file.path; changes.file_size = String(req.file.size); }
    await product.update(changes);
    if (req.file && previousFilePath !== req.file.path) {
      try {
        const references = await Product.count({ where: { file_path: previousFilePath, id: { [Op.ne]: product.id } } });
        if (references === 0) await removeUploadedFile(previousFilePath);
      } catch (cleanupError) {
        console.error(cleanupError);
      }
    }
    return res.json({ message: "ok" });
  } catch (error) {
    if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
    next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product || product.deletedAt) return res.status(404).json({ message: "NOK", error: "Product not found" });
    if (req.user.role !== "admin" && String(product.seller_id) !== String(req.user.id)) return res.status(403).json({ message: "forbidden" });
    await product.update({ deletedAt: new Date() });
    return res.json({ message: "ok" });
  } catch (error) { next(error); }
}

async function doPayment(req, res, next) {
  try {
    const requested = req.body.orders;
    if (!Array.isArray(requested) || requested.length === 0 || requested.length > 50 || requested.some((item) => !item || typeof item !== "object")) return res.status(400).json({ message: "NOK", error: "Invalid cart" });
    const productIds = requested.map((item) => Number(item && item.id));
    const quantities = new Map(requested.map((item) => [Number(item.id), item.quantity === undefined ? 1 : Number(item.quantity)]));
    if (
      productIds.some((id) => !Number.isSafeInteger(id) || id <= 0) ||
      new Set(productIds).size !== productIds.length ||
      [...quantities.values()].some((quantity) => !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 50)
    ) {
      return res.status(400).json({ message: "NOK", error: "Invalid products or quantities" });
    }
    const products = await Product.findAll({ where: { id: { [Op.in]: productIds }, status: "active", deletedAt: null } });
    if (products.length !== productIds.length) return res.status(400).json({ message: "NOK", error: "One or more products are unavailable" });
    const total = products.reduce((sum, product) => sum + Number(product.price) * quantities.get(product.id), 0);
    if (!Number.isSafeInteger(total) || total <= 0) return res.status(400).json({ message: "NOK", error: "Invalid payment amount" });

    const payment = await zarinapl.PaymentRequest({
      Amount: total,
      CallbackURL: BACKEND_URL + "/product/checkpayment",
      Description: "خرید محصول دیجیتال",
    });
    if (!payment || Number(payment.status) !== 100 || !payment.authority || !payment.url) {
      return res.status(502).json({ message: "NOK", error: "Payment gateway did not create a valid request" });
    }
    await Order.bulkCreate(products.map((product) => ({
      status: "pending", amount: Number(product.price) * quantities.get(product.id), payment_ref: payment.authority,
      buyer_id: req.user.id, product_id: product.id,
    })));
    return res.json({ url: payment.url });
  } catch (error) { next(error); }
}

async function checkpayment(req, res, next) {
  try {
    const { Authority, Status } = req.query;
    if (!Authority) return res.redirect(FRONTEND_URL + "/?payment=failed");

    const result = await sequelize.transaction(async (transaction) => {
      const orders = await Order.findAll({
        where: { payment_ref: Authority },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (orders.length === 0) return { state: "missing" };
      if (orders.every((order) => order.status === "paid")) return { state: "paid", ref: Authority };
      if (orders.some((order) => order.status !== "pending")) return { state: "failed" };

      if (Status !== "OK") return { state: "failed" };

      const amount = orders.reduce((sum, order) => sum + Number(order.amount), 0);
      const verification = await zarinapl.PaymentVerification({ Amount: amount, Authority });
      if (!verification || ![100, 101].includes(Number(verification.status))) return { state: "failed" };

      await Order.update(
        { status: "paid", transaction_ref: String(verification.refId || Authority) },
        { where: { payment_ref: Authority, status: "pending" }, transaction },
      );
      return { state: "paid", ref: verification.refId || Authority };
    });

    if (result.state !== "paid") return res.redirect(FRONTEND_URL + "/?payment=failed");
    // front end url=>localhost:1234
    
    return res.redirect(FRONTEND_URL + "/payment-success.html?authority=" + encodeURIComponent(Authority));
  } catch (error) {
    next(error);
  }
}
async function getPaymentResult(req, res, next) {
  try {
    const authority = String(req.params.authority || "").trim();
    if (!authority || authority.length > 100) return res.status(400).json({ message: "NOK", error: "Invalid payment reference" });

    const orders = await Order.findAll({
      where: { payment_ref: authority, buyer_id: req.user.id, status: "paid" },
      attributes: ["id", "amount", "createdAt", "transaction_ref"],
      include: [{
        model: Product,
        as: "product",
        attributes: ["id", "title"],
      }],
      order: [["createdAt", "ASC"]],
    });

    if (orders.length === 0) return res.status(404).json({ message: "NOK", error: "Paid order not found" });

    const transactionRefs = [...new Set(orders.map((order) => order.transaction_ref).filter(Boolean))];
    if (transactionRefs.length !== 1) return res.status(409).json({ message: "NOK", error: "Payment transaction reference is unavailable" });

    const resultOrders = orders.map((order) => order.get({ plain: true }));
    const total = resultOrders.reduce((sum, order) => sum + Number(order.amount), 0);

    return res.json({
      transactionRef: transactionRefs[0],
      total,
      paidAt: resultOrders[0].createdAt,
      orders: resultOrders,
    });
  } catch (error) {
    next(error);
  }
}

async function postCreateOrder(req, res) {
  return res.status(410).json({ message: "NOK", error: "Orders are created only after verified gateway payment" });
}

async function download(req, res, next) {
  try {
    const order = await Order.findOne({
      where: { product_id: req.params.orderId, buyer_id: req.user.id, status: "paid" },
      include: [{ model: Product, as: "product" }],
    });
    if (!order || !order.product) return res.status(403).json({ message: "forbidden" });
    const fullPath = safeUploadPath(order.product.file_path);
    if (!fullPath) return res.status(403).json({ message: "forbidden" });
    if (!(await validateStoredFile(order.product.file_path))) {
      return res.status(404).json({ message: "NOK", error: "Product file is unavailable or invalid" });
    }
    const safeTitle = String(order.product.title || "product").replace(/[\\/:*?"<>|]/g, "_");
    return res.download(fullPath, safeTitle + path.extname(fullPath), {
      headers: { "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) { next(error); }
}

async function getDownload(req, res, next) {
  try {
    const { orderIds } = req.body;
    if (!Array.isArray(orderIds) || orderIds.length === 0 || orderIds.length > 100) return res.status(400).json({ message: "NOK", error: "Invalid product list" });
    const ids = orderIds.map(Number);
    if (ids.some((id) => !Number.isSafeInteger(id) || id <= 0)) return res.status(400).json({ message: "NOK", error: "Invalid product list" });
    const orders = await Order.findAll({
      where: { buyer_id: req.user.id, status: "paid", product_id: { [Op.in]: ids } },
      include: [{ model: Product, as: "product", attributes: { exclude: ["file_path"] } }],
    });
    return res.json(orders.map((order) => order.get({ plain: true })));
  } catch (error) { next(error); }
}

async function checkOrder(req, res, next) {
  try {
    const { orderIds } = req.body;
    if (!Array.isArray(orderIds) || orderIds.length === 0 || orderIds.length > 100) return res.status(400).json({ message: "NOK", error: "Invalid product list" });
    const ids = orderIds.map(Number);
    if (ids.some((id) => !Number.isSafeInteger(id) || id <= 0)) return res.status(400).json({ message: "NOK", error: "Invalid product list" });
    const orders = await Order.findAll({
      where: { buyer_id: req.user.id, status: "paid", product_id: { [Op.in]: ids } },
      attributes: ["product_id"], raw: true,
    });
    const ownedIds = new Set(orders.map((order) => Number(order.product_id)));
    return res.json({ message: ids.every((id) => ownedIds.has(id)) ? "ok" : "nok" });
  } catch (error) { next(error); }
}

async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.findAll({
      where: { buyer_id: req.user.id, status: "paid" },
      attributes: ["id", "product_id", "createdAt"],
      include: [{
        model: Product,
        as: "product",
        attributes: ["id", "title", "file_size", "createdAt"],
      }],
      order: [["createdAt", "DESC"]],
    });
    return res.json(orders);
  } catch (error) {
    next(error);
  }
}

async function getSellerProduct(req, res, next) {
  try {
    const products = await Product.findAll({ where: { seller_id: req.user.id, deletedAt: null } });
    return res.json(products);
  } catch (error) { next(error); }
}

async function postProductAdmin(req, res, next) {
  try {
    const products = await Product.findAll({
      where: { status: "pending", deletedAt: null },
      include: [{ model: User, as: "seller", attributes: ["id", "name", "email"] }],
    });
    return res.json(products.map((product) => product.get({ plain: true })));
  } catch (error) { next(error); }
}

async function updateStatusAdmin(req, res, next) {
  try {
    const { id, status } = req.body;
    if (!Number.isSafeInteger(Number(id)) || !["active", "inactive", "pending"].includes(status)) return res.status(400).json({ message: "NOK", error: "Invalid product status data" });
    const product = await Product.findByPk(id);
    if (!product || product.deletedAt) return res.status(404).json({ message: "NOK", error: "Product not found" });
    await product.update({ status });
    return res.json({ message: "ok" });
  } catch (error) { next(error); }
}

async function getAllProductAdmin(req, res, next) {
  try {
    const products = await Product.findAll({
      where: { deletedAt: null },
      include: [{ model: User, as: "seller", attributes: ["id", "name", "email"] }],
    });
    return res.json(products.map((product) => product.get({ plain: true })));
  } catch (error) { next(error); }
}

async function getProdInactive(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.prodId);
    if (!product || product.deletedAt) return res.status(404).json({ message: "NOK", error: "Product not found" });
    await product.update({ status: "inactive" });
    return res.json({ message: "ok" });
  } catch (error) { next(error); }
}

async function postProductSeller(req, res, next) {
  return getSellerProduct(req, res, next);
}

async function postEditProductSeller(req, res, next) {
  try {
    const { id, title, price, description, category } = req.body;
    const product = await Product.findByPk(id);
    if (!product || product.deletedAt) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(404).json({ message: "NOK", error: "Product not found" });
    }
    if (String(product.seller_id) !== String(req.user.id)) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(403).json({ message: "forbidden" });
    }
    const parsedPrice = Number(price);
    if (!title || !Number.isSafeInteger(parsedPrice) || parsedPrice <= 0) {
      if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
      return res.status(400).json({ message: "NOK", error: "Invalid product data" });
    }
    const previousFilePath = product.file_path;
    const changes = { title: String(title).trim(), price: parsedPrice, description, category, status: "pending" };
    if (req.file) { changes.file_path = req.file.path; changes.file_size = String(req.file.size); }
    await product.update(changes);
    if (req.file && previousFilePath !== req.file.path) {
      try {
        const references = await Product.count({ where: { file_path: previousFilePath, id: { [Op.ne]: product.id } } });
        if (references === 0) await removeUploadedFile(previousFilePath);
      } catch (cleanupError) {
        console.error(cleanupError);
      }
    }
    return res.json({ message: "ok" });
  } catch (error) {
    if (req.file) await removeUploadedFile(req.file.path).catch(() => {});
    next(error);
  }
}

async function postSellerSales(req, res, next) {
  try {
    const products = await Product.findAll({ where: { seller_id: req.user.id }, attributes: ["id"] });
    const productIds = products.map((product) => product.id);
    if (productIds.length === 0) return res.json([]);
    const sales = await Order.findAll({
      where: { product_id: { [Op.in]: productIds }, status: "paid" },
      include: [
        { model: Product, as: "product", attributes: ["id", "title", "price"] },
        { model: User, as: "buyer", attributes: ["id", "name"] },
      ],
    });
    const totalBalance = sales.reduce((sum, order) => sum + Number(order.amount), 0);
    await User.update({ balance: totalBalance }, { where: { id: req.user.id } });
    return res.json(sales);
  } catch (error) { next(error); }
}

async function postSellerBalance(req, res, next) {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ["balance"] });
    if (!user) return res.status(404).json({ message: "NOK", error: "User not found" });
    return res.json(user.balance);
  } catch (error) { next(error); }
}

module.exports = {
  createProduct, getAllProducts, getProductById, postEditProduct, deleteProduct,
  doPayment, checkpayment, getPaymentResult, postCreateOrder, getDownload, download, checkOrder,
  getSellerProduct, getMyOrders, postProductAdmin, updateStatusAdmin, getAllProductAdmin,
  getProdInactive, postProductSeller, postEditProductSeller, postSellerSales, postSellerBalance,
};
