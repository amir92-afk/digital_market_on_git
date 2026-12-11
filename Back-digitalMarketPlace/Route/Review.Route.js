const express = require("express");
const router = express.Router();
const ReviewController = require("../Controller/Review.Controller");
const { authenticate, authorize } = require("../middleware/auth");

router.post("/new-review", authenticate, ReviewController.postNewReview);
router.get("/getReviews/:id", ReviewController.getReview);
router.get("/getReviewsAdmin/:id", authenticate, authorize("admin"), ReviewController.getReviewAdmin);
router.post("/updateStatus", authenticate, authorize("admin"), ReviewController.postupdateStatus);

module.exports = router;
