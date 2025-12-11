import { StudentController } from "../controllers";
import { Router, type Request,type Response } from "express";

const studentRouter: Router = Router();

const studentController  = new StudentController();

studentRouter.get("/", studentController.getAllStudents);
studentRouter.get("/:id", studentController.getStudent);
studentRouter.post("/",studentController.createStudent);
studentRouter.put("/:id",studentController.updateStudent)
studentRouter.delete("/:id", studentController.deleteStudent);

export default studentRouter;