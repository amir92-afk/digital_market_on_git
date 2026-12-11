const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Ticket = sequelize.define(
  "Ticket",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(200), allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    status: {
      type: DataTypes.ENUM("open", "in_progress", "answered", "closed"),
      defaultValue: "open",
    },
    priority: {
      type: DataTypes.ENUM("low", "medium", "high"),
      defaultValue: "medium",
    },
    user_id: { type: DataTypes.INTEGER, allowNull: false }, // کاربر ایجادکننده تیکت
    admin_answer: { type: DataTypes.TEXT, allowNull: true },
    answered_by: { type: DataTypes.INTEGER, allowNull: true }, // ادمین پاسخ‌دهنده
    answered_at: { type: DataTypes.DATE, allowNull: true },
  },
  {
    tableName: "tickets",
    timestamps: true,
    underscored: true,
  },
);

module.exports = Ticket;
