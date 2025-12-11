import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().min(3).required()
    .messages({
      "string.base": "Name must be a string",
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters",
      "any.required": "Name is required"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.base": "Email must be a string",
      "string.empty": "Email is required",
      "string.email": "Email format is invalid",
      "any.required": "Email is required"
    }),

  password: Joi.string()
    .min(5)
    .required()
    .messages({
      "string.base": "Password must be a string",
      "string.empty": "Password is required",
      "string.min": "Password must be at least 5 characters",
      "any.required": "Password is required"
    }),
});


export const updateUserSchema = Joi.object({
  name: Joi.string().min(3),
  email: Joi.string().email(),
  password: Joi.string().min(5)
});
