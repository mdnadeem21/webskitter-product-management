const joi = require('joi');


const validateProduct=joi.object({
    name:joi.string()
    .required()
    .min(3),

    description:joi.string()
    .required(),
    
    shortDescription:joi.string(),

    brand:joi.string()
    .required(),

    category:joi.string()
    .required(),

    price:joi.number(),
    discountPrice:joi.number(),
    currency:joi.string(),
    variants:joi.string(),
    images:joi.string(),
    tags:joi.string(),
    status:joi.string(),
    isDeleted:joi.bool(),
    ratings:joi.number()
  

})



module.exports= validateProduct