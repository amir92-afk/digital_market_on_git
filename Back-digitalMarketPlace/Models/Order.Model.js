const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require('./Users.Model');
const Product = require('./Product.Model');
const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "paid", "failed", "refunded"),
      defaultValue: "pending",
    },
    payment_ref: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    transaction_ref: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    buyer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Product,
        key: "id",
      },
    },
  },
  {
    tableName: "orders",
    timestamps: true,
    underscored: true,
  },
);

module.exports = Order;
