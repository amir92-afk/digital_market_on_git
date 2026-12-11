const { Product, User, Order } = require("../Models");
const path = require("path");
const { Op } = require("sequelize");

const { validationResult } = require("express-validator");
const ZarinpalCheckout = require("zarinpal-checkout");
const zarinapl = ZarinpalCheckout.create(
  "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  true,
);
async function createProduct(req, res, next) {
  try {
    const { title, description, price, category } = req.body;
    if (!req.file) return res.status(400).json({ message: "NOK", error: "Product file is required" });
    const file_path = req.file.path;
    const file_size = req.file.size;
    const newProduct = {
      title,
      description,
      price,
      category,
      seller_id: req.user.id,
      file_path,
      file_size,
    };
    const result = await Product.create(newProduct);
    if (result) {
      res.json({ message: "ok" });
    }
  } catch (error) {
    console.log(error);
  }
}
async function getAllProducts(req, res, next) {
  try {
    const products = await Product.findAll({
      where: { deletedAt: null, status: "active" },
      raw: true,
    });
    if (!products) {
      throw new Error("there is no products");
    }
    res.json(products);
  } catch (error) {
    console.log(error);
  }
}
async function getProductById(req, res, bext) {
  try {
    const productId = req.params.id;
    const product = await Product.findByPk(productId, {
      where: { deletedAt: null },
      include: [
        {
          model: User,
          as: "seller",
          attributes: ["id", "name"],
        },
      ],
    });
    if (!product) {
      throw new Error("product not Found");
    }
    // console.log(product.get({ plain: true }));

    res.json(product.get({ plain: true }));
  } catch (error) {
    console.log(error);
  }
}
async function postEditProduct(req, res, next) {
  try {
    const { id, title, price, description, category } = req.body;
    const file = req.file;

    const product = await Product.findByPk(id);

    if (!product || product.deleted_at) return res.status(404).json({ message: "NOK", error: "Product not found" });
    if (req.user.role !== "admin" && String(product.seller_id) !== String(req.user.id)) return res.status(403).json({ message: "forbidden" });

    const result = await product.update({
      title,
      price,
      description,
      category,
    });
    if (!result) {
      throw new Error("update faild");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function deleteProduct(req, res, next) {
  try {
    const prodId = req.params.id;
    const product = await Product.findByPk(prodId);
    if (!product) return res.status(404).json({ message: "NOK", error: "Product not found" });
    if (req.user.role !== "admin" && String(product.seller_id) !== String(req.user.id)) return res.status(403).json({ message: "forbidden" });
    // await Order.destroy({ where: { product_id: prodId } });
    const result = await product.update({ deletedAt: new Date() });
    if (!result) {
      throw new Error("delete failed");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function doPayment(req, res, next) {
  try {
    const totalprice = parseInt(req.body.total);
    const orders = req.body.orders;
    var check_price = 0;
    orders.forEach((order) => {
      check_price = check_price + parseInt(order.price);
    });
    if (check_price === totalprice) {
      var orderIds = [];
      orders.forEach((item) => {
        orderIds.push(item.id);
      });
      zarinapl
        .PaymentRequest({
          Amount: totalprice,
          CallbackURL: `http://127.0.0.1:8080/product/checkpayment?total=${totalprice}&orderIds=${orderIds}`,
          Description: "تسته فقط نترس",
          Email: "amirparsa093@gmail.com",
          Mobile: "09302767648",
        })
        .then((result) => {
          res.json({ url: result.url });
        });
    }
  } catch (error) {
    console.log(error);
  }
}
async function checkpayment(req, res, next) {
  try {
    const totalprice = parseInt(req.query.total);
    const { Authority, Status } = req.query;
    const orderIds = req.query.orderIds;
    const payres = await zarinapl.PaymentVerification({
      Amount: totalprice,
      Authority: Authority,
    });
    if (!payres.status == 100) {
      throw new Error("not paid");
    }
    res.redirect(
      `http://localhost:1234?payment=success&ref=${payres.refId}&status=${Status}&orderIds=${orderIds}`,
    );
  } catch (error) {
    console.log(error);
  }
}
async function postCreateOrder(req, res, next) {
  try {
    const { orders, total, refId, orderIds } = req.body;

    // بررسی وجود داده‌های ضروری
    if (!orders || !Array.isArray(orders) || orders.length === 0) {
      return res.status(400).json({ message: "سبد خرید خالی یا نامعتبر است" });
    }
    if (!req.user || !Number.isFinite(Number(total)) || Number(total) <= 0) {
      return res.status(400).json({ message: "اطلاعات سفارش نامعتبر است" });
    }

    // حلقه صحیح با for...of
    for (const item of orders) {
      const newOrder = {
        status: "paid",
        amount: total,
        payment_ref: refId || null,
        buyer_id: req.user.id,
        product_id: item.id,
      };
      await Order.create(newOrder);
    }

    res.json({ message: "ok", orderIds });
  } catch (error) {
    console.error("خطا در ایجاد سفارش:", error);
    res.status(500).json({ message: "خطای داخلی سرور", error: error.message });
  }
}
async function download(req, res, next) {
  try {
    const orderId = req.params.orderId;
    const order = await Order.findOne({
      where: { product_id: orderId, buyer_id: req.user.id, status: "paid" },
      include: [{ model: Product, as: "product" }],
    });
    if (!order) return res.status(403).send("دسترسی ندارید");

    let filePath = order.product.file_path;
    filePath = filePath.replace(/^uploads[\\/]uploads[\\/]/, "uploads/");

    // ساخت مسیر کامل
    const fullPath = path.join(__dirname, "..", filePath);
    res.download(fullPath, order.product.title + path.extname(fullPath));
  } catch (err) {
    res.status(401).send("لینک نامعتبر است");
  }
}
async function getDownload(req, res, next) {
  const { orderIds } = req.body;
  if (!Array.isArray(orderIds) || orderIds.length > 100) return res.status(400).json({ message: "NOK", error: "Invalid product list" });
  const ord = await Order.findAll({
    where: {
      buyer_id: req.user.id,
      status: "paid",
      product_id: { [Op.in]: orderIds },
    },
    include: [{ model: Product, as: "product" }],
  });
  const orders = ord.map((order) => order.get({ plain: true }));
  res.json(orders);
}
async function checkOrder(req, res, next) {
  try {
    var list = [];
    const { orderIds } = req.body;
    if (!Array.isArray(orderIds) || orderIds.length > 100) return res.status(400).json({ message: "NOK", error: "Invalid product list" });
    const orders = await Order.findAll({
      where: { buyer_id: req.user.id, status: "paid" },
      raw: true,
    });
    const unauthorized = orderIds.some((id) => {
      const order = orders.find((o) => String(o.product_id) === String(id));
      return !order || String(order.buyer_id) !== String(req.user.id);
    });

    if (unauthorized) {
      res.json({ message: "nok" });
    } else {
      res.json({ message: "ok" });
    }
  } catch (error) {
    console.log(error);
  }
}
async function getSellerProduct(req, res, next) {
  try {
    const userId = req.user.id;
    const sellerProducts = await Product.findAll({
      where: {
        seller_id: userId,
        deleted_at: null,
      },
    });
    if (sellerProducts) {
      res.json(sellerProducts);
    }
  } catch (error) {
    console.log(error);
  }
}
async function postProductAdmin(req, res, next) {
  try {
    const products = await Product.findAll({
      where: {
        status: "pending",
      },
      include: [{ model: User, as: "seller" }],
    });
    if (!products) {
      throw new Error("not found");
    }
    const final = products.map((prod) => prod.get({ plain: true }));
    res.json(final);
  } catch (error) {
    console.log(error);
  }
}
async function updateStatusAdmin(req, res, next) {
  try {
    const { id, status } = req.body;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: "NOK", error: "Product not found" });
    if (!["active", "inactive", "pending"].includes(status)) return res.status(400).json({ message: "NOK", error: "Invalid status" });
    const result = await product.update({ status });
    if (!result) {
      throw new Error("faild update status");
    }

    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function getAllProductAdmin(req, res, next) {
  try {
    const products = await Product.findAll({
      where: { deleted_at: null },
      include: [{ model: User, as: "seller" }],
    });
    if (!products) {
      throw new Error("products is empty");
    }
    const final = products.map((prod) => prod.get({ plain: true }));
    res.json(final);
  } catch (error) {
    console.log(error);
  }
}
async function getProdInactive(req, res, next) {
  try {
    const prodId = req.params.prodId;
    const product = await Product.findByPk(prodId);
    if (!product) return res.status(404).json({ message: "NOK", error: "Product not found" });
    const result = await product.update({ status: "inactive" });
    if (!result) {
      throw new Error("update failed");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function postProductSeller(req, res, next) {
  try {
    const currentUser = req.user;
    const products = await Product.findAll({
      where: { seller_id: currentUser.id, deleted_at: null },
    });
    if (!products) {
      throw new Error("products is empty");
    }
    res.json(products);
  } catch (error) {
    console.log(error);
  }
}
async function postEditProductSeller(req, res, next) {
  try {
    const { id, title, price, description, category } = req.body;
    const file = req.file;

    const product = await Product.findByPk(id);

    if (!product || product.deleted_at) return res.status(404).json({ message: "NOK", error: "Product not found" });
    if (String(product.seller_id) !== String(req.user.id)) return res.status(403).json({ message: "forbidden" });

    const result = await product.update({
      title,
      price,
      description,
      category,
      status: "pending",
    });
    if (!result) {
      throw new Error("update faild");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function postSellerSales(req, res, next) {
  try {
    const userId = req.user.id;
    const products = await Product.findAll({ where: { seller_id: userId } });
    const productsId = products.map((p) => p.id);
    const sales = await Order.findAll({
      where: { product_id: { [Op.in]: productsId } },
      include: [
        { model: Product, as: "product", attributes: ["id", "title", "price"] },
        { model: User, as: "buyer", attributes: ["id", "name"] },
      ],
    });
    if (!sales) {
      throw new Error("sales is empty");
    }
    var totalBalance = 0;
    sales.forEach((item) => {
      totalBalance = totalBalance + parseInt(item.product.price);
    });
    const user = await User.findByPk(userId);
    const result = await user.update({ balance: totalBalance });
    res.json(sales);
  } catch (error) {
    console.log(error);
  }
}
async function postSellerBalance(req, res, next) {
  try {
    const userId = req.user.id;
    const user = await User.findByPk(userId);
    res.json(user.balance);
  } catch (error) {
    console.log(error);
  }
}
module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  postEditProduct,
  deleteProduct,
  doPayment,
  checkpayment,
  postCreateOrder,
  getDownload,
  download,
  checkOrder,
  getSellerProduct,
  postProductAdmin,
  updateStatusAdmin,
  getAllProductAdmin,
  getProdInactive,
  postProductSeller,
  postEditProductSeller,
  postSellerSales,
  postSellerBalance,
};
