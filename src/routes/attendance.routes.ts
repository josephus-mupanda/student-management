import { Router } from "express";
import { AttendanceController } from "../controllers";

const attendanceRouter = Router();
const controller = new AttendanceController();

attendanceRouter.post("/", controller.createAttendance);
attendanceRouter.get("/", controller.getAllAttendances);
attendanceRouter.get("/:attendanceId", controller.getAttendance);
attendanceRouter.delete("/:attendanceId", controller.deleteAttendance);
attendanceRouter.get("/student/:studentId", controller.getAttendanceByStudent);

export default attendanceRouter;
