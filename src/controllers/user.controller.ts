import { Response, Request } from "express";
import { CreateUserRequesParams, GetUserRequestParam, UserInterface } from "../types";
import { UserService } from "../services";

const userService  =  new UserService();
export class UserController {

   createUser(req: CreateUserRequesParams, res: Response) {
           const { name,email, password } = req.body;
   
            if (!name || !email || !password) {
            return res.status(400).json({ message: "name, email and password are required" });
            }

           const user = userService.createUser({
               name,
               email,
               password,
           });
   
           res.status(201).json({
               message: "User recorded successfully",
               data: user
           });
       }
   
       getAllUsers(req: any, res: Response) {
           res.status(200).json({
               message: "Users fetched",
               data: userService.getAll()
           });
       }
   
    getUser(req: GetUserRequestParam, res: Response) {
        const { userId } = req.params;

        const user = userService.getOne(userId);

        if (!user) return res.status(404).json({ message: "user not found" });

        res.status(200).json({
            message: "user fetched",
            data: user
        });
    }

   
    updateUser(req: GetUserRequestParam, res: Response) {
        const {userId } = req.params;
        const updateData = req.body as Partial<UserInterface>;

        const updated = userService.update(userId, updateData);

        if (!updated) return res.status(404).json({ message: "user not found" });

        res.status(200).json({
        message: "user updated",
        data: updated,
        });
    }

    deleteUser(req: GetUserRequestParam, res: Response) {
        const { userId } = req.params;

        const deleted = userService.delete(userId);

        if (!deleted) return res.status(404).json({ message: "user not found" });

        res.status(200).json({ message: "user deleted" });
    }
}