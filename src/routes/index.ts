import studentRouter from "./student.routes";
import attendanceRouter from "./attendance.routes";

import { Router } from "express";

const mainRouter: Router  = Router();

mainRouter.use("/students", studentRouter);
mainRouter.use("/attendances", attendanceRouter);

export {mainRouter};
