const { Op } = require("sequelize");
const { Review, User } = require("../Models");
const JWT = require("jsonwebtoken");
async function postNewReview(req, res, next) {
  try {
    const { token, productId, rating, comment } = req.body;
    const userId = JWT.verify(token, "amirhoseinInthehouse").userId;
    const result = await Review.create({
      user_id: parseInt(userId),
      product_id: parseInt(productId),
      comment: comment,
      rating: parseInt(rating),
    });
    if (!result) {
      throw new Error("create Review failed");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function getReview(req, res, next) {
  try {
    const prodId = req.params.id;
    const reviews = await Review.findAll({
      where: { product_id: prodId, status: "approved" },
      include: [{ model: User, as: "user" }],
    });

    if (!reviews) {
      throw new Error("review is empty");
    }
    const final = reviews.map((i) => i.get({ plain: true }));
    res.json(final);
  } catch (error) {
    console.log(error);
  }
}
async function postupdateStatus(req, res, next) {
  try {
    const { revId, status } = req.body;
    const review = await Review.findByPk(revId);
    const result = await review.update({ status: status });
    if (!result) {
      throw new Error("update review failed");
    }
    res.json({ message: "ok" });
  } catch (error) {
    console.log(error);
  }
}
async function getReviewAdmin(req, res, next) {
  try {
    const prodId = req.params.id;
    const reviews = await Review.findAll({
      where: { product_id: prodId },
      include: [{ model: User, as: "user" }],
    });

    if (!reviews) {
      throw new Error("review is empty");
    }
    const final = reviews.map((i) => i.get({ plain: true }));
    res.json(final);
  } catch (error) {
    console.log(error);
  }
}
module.exports = { postNewReview, getReview, postupdateStatus, getReviewAdmin };
