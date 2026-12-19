const sequelize = require("../config/db");
const User = require("./Users.Model");
const Product = require("./Product.Model");
const Order = require("./Order.Model");
const Review = require("./Review.Model");
const Ticket = require("./Ticket.Model");
const IdempotencyRequest = require("./IdempotencyRequest.Model");

User.hasMany(Product, { as: "products", foreignKey: "seller_id" });
User.hasMany(Order, { as: "orders", foreignKey: "buyer_id" });
User.hasMany(Review, { as: "reviews", foreignKey: "user_id" });
User.hasMany(Ticket, { as: "tickets", foreignKey: "user_id" });
Product.belongsTo(User, { as: "seller", foreignKey: "seller_id" });
Product.hasMany(Order, { as: "orders", foreignKey: "product_id" });
Product.hasMany(Review, { as: "reviews", foreignKey: "product_id" });
Order.belongsTo(User, { as: "buyer", foreignKey: "buyer_id" });
Order.belongsTo(Product, { as: "product", foreignKey: "product_id" });
Review.belongsTo(User, { as: "user", foreignKey: "user_id" });
Review.belongsTo(Product, { as: "product", foreignKey: "product_id" });
Ticket.belongsTo(User, { as: "user", foreignKey: "user_id" });
Ticket.belongsTo(User, { as: "admin", foreignKey: "answered_by" });

module.exports = {
  sequelize,
  User,
  Product,
  Order,
  Review,
  Ticket,
  IdempotencyRequest,
};
