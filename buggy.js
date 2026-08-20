// // buggy.js – isme 5 galtiyan hain, sab dhoondho aur fix karo
// const express = require("express");
// const app = express();

// app.use(errorHandler);                // (1)
// app.use("/reviews", reviewRouter);

// const getReview = async (req, res) => { // (2)
//   const review = await ReviewModel.findById(req.params.id);
//   if (!review) {
//     res.status(200).json({ success: false, message: "not found" }); // (3)
//   }
//   res.json(review);                    // (4)
// };

// app.use((err, req, res) => {           // (5)
//   res.status(500).send(err.message);
// });
 
//corrected version bugs fix karne ke baad 

const express = require("express");
const app = express();

app.use("/reviews", reviewRouter);

const getReview = async (req, res, next) => {
  try {
    const review = await ReviewModel.findById(req.params.id);
    if (!review) {
      return next(notFound("Review not found"));
    }
    res.json({ success: true, data: review });
  } catch (err) {
    next(err);
  }
};

app.use(notFound);

app.use(errorHandler);
