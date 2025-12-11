import type { Request,Response } from "express";
import { StudentService} from "../services";
import { ResponseService } from "../utils";
import { CreateStudentsRequest,GetStudentIdParamsRequest, StudentInterface } from "../types";

const response = new ResponseService();
const studentService = new StudentService();

export class StudentController {

    getAllStudents (req:Request,res: Response){
        response.response<StudentInterface[]>({
            res,
            data: studentService.getAllUser(),
            message: "fetched well",
        });
    }

    getStudent (req:GetStudentIdParamsRequest, res:Response){
        const { studentId } = req.params;
        const studentDetails = studentService.findUser({ userId: studentId });
        if (!studentDetails) {
            res.status(404).json({
            message: "Student Not Found",
            });
        }

        res.status(200).json({
            message: "student Fetched well",
            data: studentDetails,
        });
    }

    createStudent(req:CreateStudentsRequest,res:Response){
        try {
            const { name, age, isActive } = req.body;

            if (!name || !age || !isActive) {
                return res.status(400).json({
                    message: "Your missing field",
                });
            }
            const student = studentService.createUser({
                name,
                age,
                isActive,
            });

            response.response({
                res,
                data: student,
                success: true,
                statusCode: 201,
                message: "Student Created Successfully",
            });

        } catch (error) {
            const { message, stack } = error as Error;
            response.response({
                res,
                statusCode: 500,
                message,
                error: stack,
            });
            res.status(500).json({
                message,
                stack,
            });
        }
    }

    updateStudent(req:GetStudentIdParamsRequest,res: Response){
        const { studentId } = req.params;
        const updated = studentService.updateUser({
            userId: studentId,
            updateData: req.body,
        });

        if (!updated) {
            return res.status(404).json({ message: "Student Not Found" });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: updated,
        });
    }
    
    deleteStudent (req: GetStudentIdParamsRequest,res:Response){
        const { studentId } = req.params;
        const deleted = studentService.deleteUser({ userId: studentId });

        if (!deleted) {
            return res.status(404).json({ message: "Student Not Found" });
        }

        res.status(200).json({
            message: "Student deleted (soft delete)",
        });
    }
}


