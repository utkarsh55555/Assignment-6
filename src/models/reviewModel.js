const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    comment: {
        type: String,
        required: true,
        trim: true,
        validate:{
            validator: function(v){
                if(v.isEmpty){
                    return `Comment cannot be empty`;
                }
                return true;
            }
        }
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
        validate: {
            validator: function(v) {
                return Number.isInteger(v);
            },
            message: 'Rating must be an integer'
        }
    },
    reviewerName: {
        type: String,
        required: true,
        min:2,
        max:50,
        trim: true
    },
    status: {
        type: String,
        default: "pending",
        enum: ["pending", "approved", "rejected"]
    },
    isVerifiedPurchase: {
        type: Boolean,
        default: false
    },
    helpfulCount: {
        type: Number,
        default: 0,
        validate: {
            validator: function(v) {
                return v >= 0;
            },
            message: 'Helpful count cannot be negative'
        }
    }
});

module.exports = mongoose.model("Review", reviewSchema);

