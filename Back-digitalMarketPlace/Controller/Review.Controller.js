const { Review, User } = require("../Models");

async function postNewReview(req, res, next) {
  try {
    const { productId, rating, comment } = req.body;
    const parsedRating = Number(rating);
    if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5 || !Number.isInteger(Number(productId))) {
      return res.status(400).json({ message: "NOK", error: "Invalid review data" });
    }
    await Review.create({
      user_id: req.user.id,
      product_id: Number(productId),
      comment: String(comment || "").trim(),
      rating: parsedRating,
    });
    return res.status(201).json({ message: "ok" });
  } catch (error) {
    next(error);
  }
}

async function getReview(req, res, next) {
  try {
    const reviews = await Review.findAll({
      where: { product_id: req.params.id, status: "approved" },
      include: [{ model: User, as: "user", attributes: ["id", "name"] }],
    });
    return res.json(reviews);
  } catch (error) {
    next(error);
  }
}

async function postupdateStatus(req, res, next) {
  try {
    const { revId, status } = req.body;
    if (!["approved", "rejected", "pending"].includes(status)) return res.status(400).json({ message: "NOK", error: "Invalid status" });
    const review = await Review.findByPk(revId);
    if (!review) return res.status(404).json({ message: "NOK", error: "Review not found" });
    await review.update({ status });
    return res.json({ message: "ok" });
  } catch (error) {
    next(error);
  }
}

async function getReviewAdmin(req, res, next) {
  try {
    const reviews = await Review.findAll({
      where: { product_id: req.params.id },
      include: [{ model: User, as: "user", attributes: ["id", "name"] }],
    });
    return res.json(reviews);
  } catch (error) {
    next(error);
  }
}

module.exports = { postNewReview, getReview, postupdateStatus, getReviewAdmin };
