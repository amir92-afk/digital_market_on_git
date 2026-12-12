const { sequelize } = require("../Models");

async function initDatabase() {
  try {
    await sequelize.authenticate();
    console.log("✅ connection to db was successfull");
    await sequelize.sync({ alter: false });
    console.log("✅ All Models were sync");
  } catch (error) {
    console.error("❌ error on connection to db:", error);
    throw error;
  }
}
module.exports = { initDatabase };
