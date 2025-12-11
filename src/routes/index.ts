import studentRouter from "./student.routes";
import attendanceRouter from "./attendance.routes";
import userRouter from "./user.routes";

import { Router } from "express";

const mainRouter: Router  = Router();

mainRouter.use("/students", studentRouter);
mainRouter.use("/attendances", attendanceRouter);
mainRouter.use("/users",  userRouter);

export {mainRouter};
