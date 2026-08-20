const reviewModel = require("../models/reviewModel");

async function createReview(reviewData){
    const {title,comment,reviewerName,rating} = reviewData;
    const alreadyReviewed = await reviewModel.findOne({reviewerName,title});
    if(alreadyReviewed){
        throw new Error("You have already reviewed this");
    }
    return await reviewModel.create({
        title,
        comment,
        reviewerName,
        rating
    });
}

async function getReviews({ status,minRating, page = 1, limit = 10 }) {
  const filter = {};
  if (status) filter.status = status;
  if (minRating) filter.rating = { $gte: minRating };
  const [reviews, total] = await Promise.all([
    reviewModel.find(filter).skip((page - 1) * limit).limit(limit),
    reviewModel.countDocuments(filter)
  ]);
  return {
    reviews,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  };
}

async function getReviewById(id){
    const review = await reviewModel.findById(id);
    if(!review){
        throw new Error("Review not found");
    }
    return review;
}

async function updateReview(id, updateData){
    const review = await reviewModel.findById(id);
    if(!review){
        throw new Error("Review not found");
    }
    Object.assign(review, updateData);
    return await review.save();
}

async function deleteReview(id) {
  const review = await reviewModel.findByIdAndDelete(id);
  if (!review) {
    throw new Error("Review not found");
  }
  return review;
}

async function approveReview(id) {
  const review = await reviewModel.findById(id);
  if (!review) {
    throw new Error("Review not found");
  }
  if(review.status === "approved"){
    throw new Error("Review is already approved");
  }
  review.status = "approved";
  return await review.save();
}

module.exports = {
    createReview,
    getReviews,
    getReviewById,
    updateReview,
    deleteReview,
    approveReview   
};
