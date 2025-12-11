import { Response } from "express";
import { AttendanceService } from "../services";
import { CreateAttendanceRequest, GetAttendanceIdParamsRequest, GetStudentIdParamsRequest } from "../types";

const attendanceService = new AttendanceService();

export class AttendanceController {

    createAttendance(req: CreateAttendanceRequest, res: Response) {
        const { studentId, status, arrivalTime, reason } = req.body;

        if (!studentId || !status) {
            return res.status(400).json({ message: "studentId and status are required" });
        }

        if (status === "excused" && !reason) {
            return res.status(400).json({ message: "excuseReason is required when status is excused" });
        }

        if (status === "late" && !arrivalTime) {
            return res.status(400).json({ message: "arrivalTime is required when status is late" });
        }

        const attendance = attendanceService.createAttendance({
            studentId,
            status,
            arrivalTime,
            reason,
        });

        res.status(201).json({
            message: "Attendance recorded successfully",
            data: attendance
        });
    }

    getAllAttendances(req: any, res: Response) {
        res.status(200).json({
            message: "Attendances fetched",
            data: attendanceService.getAll()
        });
    }

    getAttendance(req: GetAttendanceIdParamsRequest, res: Response) {
        const { attendanceId } = req.params;

        const attendance = attendanceService.getOne(attendanceId);

        if (!attendance) return res.status(404).json({ message: "Attendance not found" });

        res.status(200).json({
            message: "Attendance fetched",
            data: attendance
        });
    }

    getAttendanceByStudent(req: GetStudentIdParamsRequest, res: Response) {
        const { studentId } = req.params;

        const data = attendanceService.getByStudent(studentId);

        res.status(200).json({
            message: "Attendances fetched for student",
            data
        });
    }

    deleteAttendance(req: GetAttendanceIdParamsRequest, res: Response) {
        const { attendanceId } = req.params;

        const deleted = attendanceService.delete(attendanceId);

        if (!deleted) return res.status(404).json({ message: "Attendance not found" });

        res.status(200).json({ message: "Attendance deleted" });
    }
}
