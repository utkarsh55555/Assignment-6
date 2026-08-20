const reviewService = require("../services/reviewService");

exports.createReview = async (req, res) => {
  try {
    const review = await reviewService.createReview(req.body);
    res.status(201).json({ success: true, message: "Review created", data: review });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const result = await reviewService.getReviews(req.query);
    res.status(200).json({ success: true, message: "Reviews fetched", data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getReviewById = async (req, res) => {
  try {
    const review = await reviewService.getReviewById(req.params.id);
    res.status(200).json({ success: true, message: "Review found", data: review });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const review = await reviewService.updateReview(req.params.id, req.body);
    res.status(200).json({ success: true, message: "Review updated", data: review });
  } catch (err) {
    const status = err.message.includes("not found") ? 404 : 400;
    res.status(status).json({ success: false, message: err.message });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const review = await reviewService.deleteReview(req.params.id);
    res.status(200).json({ success: true, message: "Review deleted", data: review });
  } catch (err) {
   const status = err.message.includes("not found") ? 404 : 400;
   res.status(status).json({ success: false, message: err.message });
  }
};

exports.approveReview = async (req,res) => {
    try {
        const review = await reviewService.approveReview(req.params.id);
        res.status(200).json({ success: true, message: "Review approved", data: review });
    } catch (err) {
        const status = err.message.includes("not found") ? 404 : 400;
        res.status(status).json({ success: false, message: err.message });
    }
}
