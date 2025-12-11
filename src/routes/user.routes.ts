import { Router } from "express";
import { UserController } from "../controllers";
import { validate } from "../middlewares";
import { createUserSchema, updateUserSchema } from "../validators";

const userRouter : Router = Router();
const userController = new UserController();

userRouter.post("/", validate(createUserSchema, "body"), userController.createUser);
userRouter.get("/", userController.getAllUsers);
userRouter.get("/:userId",userController.getUser);
userRouter.put("/:userId", validate(updateUserSchema, "body"), userController.updateUser);
userRouter.delete("/:userId", userController.deleteUser);

export default userRouter;
