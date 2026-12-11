const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
// const Review = require("./Review.Model");
// const Product = require("./Product.Model");
// const Order = require("./Order.Model");
const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false, // NOT NULL
      validate: {
        notEmpty: { msg: "نام نمی‌تواند خالی باشد" },
      },
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true, // UNIQUE
      validate: {
        isEmail: { msg: "ایمیل نامعتبر است" },
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("user", "seller", "admin"),
      defaultValue: "user",
    },
    balance: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
  },
  {
    tableName: "users",
    timestamps: true, // created_at و updated_at خودکار
    underscored: true, // created_at به جای createdAt
  },
);

module.exports = User;
