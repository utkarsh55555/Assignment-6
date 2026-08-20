const express = require("express");
const router = express.Router();
const { bodyValidation, queryValidation, paramsValidation } = require("../middleware/validationMiddleware");
const { createReviewSchema, getReviewsSchema, reviewIdSchema, updateReviewSchema } = require("../validationSchema/reviewValidationSchema");
const ReviewController = require("../controllers/reviewController");

// // Test body validation
// router.post("/createReview", bodyValidation(createReviewSchema), (req, res) => {
//   res.status(201).json({ message: "Body validated successfully!", data: req.body });
// });

// // Test query validation
// router.get("/getReviews", queryValidation(getReviewsSchema), (req, res) => {
//   res.json({ message: "Query validated successfully!", data: req.query });
// });

// // Test params validation
// router.get("/reviews/:id", paramsValidation(reviewIdSchema), (req, res) => {
//   res.json({ message: "Params validated successfully!", data: req.params });
// });

// // Test update body validation
// router.patch("/reviews/:id", bodyValidation(updateReviewSchema), (req, res) => {
//   res.json({ message: "Update body validated successfully!", data: req.body });
// });

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Routes are working!" });
});

router.post("/reviews/createReview", bodyValidation(createReviewSchema), ReviewController.createReview);
router.get("/reviews/getReviews", queryValidation(getReviewsSchema), ReviewController.getReviews);
router.get("/reviews/getReviewById/:id", (req, res, next) => {
    console.log("Route hit for getReviewById:", req.params);
    next();
}, paramsValidation(reviewIdSchema), ReviewController.getReviewById);
router.patch("/reviews/updateReview/:id", paramsValidation(reviewIdSchema), bodyValidation(updateReviewSchema), ReviewController.updateReview);
router.delete("/reviews/deleteReview/:id", paramsValidation(reviewIdSchema), ReviewController.deleteReview);
router.patch("/reviews/approveReview/:id", paramsValidation(reviewIdSchema), ReviewController.approveReview);

module.exports = router;

