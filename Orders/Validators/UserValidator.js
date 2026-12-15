const joi=require('joi');
const userSchema=joi.object({
    email:joi.string().email().required(),
    password:joi.string().min(8).required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')),
    first_name:joi.string().min(3).max(30).required().pattern(new RegExp('^[a-zA-Z]+$')),
    last_name:joi.string().min(3).max(30).required().pattern(new RegExp('^[a-zA-Z]+$')),
    age:joi.number().min(18).max(100).required(),
    gender:joi.string().valid('male', 'female', 'other').required()
});
module.exports=userSchema;