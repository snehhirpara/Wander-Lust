const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    listing : Joi.object({
        title : Joi.string().required(), 
        description : Joi.string().required(), 
        location : Joi.string().required(), 
        country : Joi.string().required(), 
        price : Joi.number().required().min(0),
    }).required()
})

// const Joi = require("joi");
module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number()
      .min(1)
      .max(5)
      .required()
      .messages({
        "number.base": "Rating must be a number",
        "number.min": "Minimum rating is 1",
        "number.max": "Maximum rating is 5",
        "any.required": "Rating is required"
      }),

    comment: Joi.string()
      .trim()
      .min(3)
      .required()
      .messages({
        "string.empty": "Comment cannot be empty",
        "string.min": "Comment must be at least 3 characters",
        "any.required": "Comment is required"
      })
  }).required()
});
