const express = require("express");
const router = express.Router();
const ReviewController = require("../Controller/Review.Controller");
router.post("/new-review", ReviewController.postNewReview);
router.get("/getReviews/:id", ReviewController.getReview);
router.get("/getReviewsAdmin/:id", ReviewController.getReviewAdmin);
router.post("/updateStatus", ReviewController.postupdateStatus);
module.exports = router;
