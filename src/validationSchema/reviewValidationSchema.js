const Joi = require("joi");

//body ke liye 
const createReviewSchema = Joi.object({
    title: Joi.string().required().min(3).max(100).trim(true),
    comment: Joi.string().required().min(10).max(500).trim(true),
    rating: Joi.number().required().min(1).max(5).integer(),
    reviewerName: Joi.string().required().min(2).max(50).trim(true)
});

//query ke liye 
const getReviewsSchema = Joi.object({
    status: Joi.string().optional().valid("pending","approved","rejected"),
    minRating: Joi.number().optional().min(1).max(5),
    page: Joi.number().optional().min(1).default(1),
    limit: Joi.number().optional().min(1).max(20).default(10),
});

//params ke liye 
const reviewIdSchema = Joi.object({
    id: Joi.string().required().hex().length(24)
});

//body ke liye 
const updateReviewSchema = Joi.object({
    title: Joi.string().optional().min(3).max(100).trim(true),
    comment: Joi.string().optional().min(10).max(500).trim(true),
    rating: Joi.number().optional().min(1).max(5).integer(),
    reviewerName: Joi.string().optional().min(2).max(50).trim(true)
}).min(1);

module.exports = {
    createReviewSchema,
    getReviewsSchema,
    reviewIdSchema,
    updateReviewSchema
};    