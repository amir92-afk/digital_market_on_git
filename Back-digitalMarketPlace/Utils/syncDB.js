const { sequelize, User, Product, Order,Review } = require("../Models");
// همگام‌سازی دیتابیس
async function initDatabase() {
  try {
    await sequelize.authenticate();
    console.log("✅ connection to db was successfull");

    // همگام‌سازی همه مدل‌ها
    await sequelize.sync({ alter: false }); // alter: true برای به‌روزرسانی جدول‌ها
    console.log("✅ All Models were sync");
  } catch (error) {
    console.error("❌ error on connection to db:", error);
    throw error;
  }
}
module.exports = { initDatabase };
