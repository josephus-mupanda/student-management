import Joi from "joi";
import { Request, Response, NextFunction } from "express";

export const validate = (
  schema: Joi.ObjectSchema,
  type: "body" | "query" | "params" = "body"
) => {
  return (req: Request, res: Response, next: NextFunction) => {

    const { error } = schema.validate(req[type], { abortEarly: true });

    if (error) {
      return res.status(400).json({
        status: "validation_error",
        errors: error.details.map((err) => err.message)
      });
    }

    next();
  };
};
