const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const IdempotencyRequest = sequelize.define(
  "IdempotencyRequest",
  {
    key: {
      type: DataTypes.STRING(128),
      primaryKey: true,
      allowNull: false,
    },
    request_hash: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    state: {
      type: DataTypes.ENUM("processing", "completed"),
      allowNull: false,
      defaultValue: "processing",
    },
    status_code: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    content_type: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    response_body: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
  },
  {
    tableName: "idempotency_requests",
    timestamps: true,
    underscored: true,
  },
);

module.exports = IdempotencyRequest;
