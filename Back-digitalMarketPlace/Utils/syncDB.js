const { Op } = require("sequelize");
const { sequelize, IdempotencyRequest } = require("../Models");

async function initDatabase() {
  try {
    await sequelize.authenticate();
    console.log("✅ connection to db was successfull");
    await sequelize.sync({ alter: false });
    await IdempotencyRequest.destroy({
      where: {
        createdAt: {
          [Op.lt]: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        },
      },
    });
    console.log("✅ All Models were sync");
  } catch (error) {
    console.error("❌ error on connection to db:", error);
    throw error;
  }
}
module.exports = { initDatabase };
