import { Request } from "express";

export type AttendanceStatus = "present" | "late" | "excused" | "absent" ;

export interface AttendanceInterface {
    id: string;
    studentId : string ;
    status : AttendanceStatus;
    arrivalTime? : string;
    reason? : string;
    createdAt:Date;
    updatedAt: Date;
    deletedAt?: Date | null ;
}

export interface CreateAttendanceRequest extends Request {
    body : Partial<AttendanceInterface>;
}

export interface GetAttendanceIdParamsRequest extends Request {
    params : {
        attendanceId : string;
    }
}