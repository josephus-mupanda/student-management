import { database, writeFile } from "../database";
import { AttendanceInterface } from "../types";

export class AttendanceService {
    
    createAttendance(data: {
        studentId: string;
        status: string;
        arrivalTime?: string;
        reason?: string;
    }): AttendanceInterface {

        const db = JSON.parse(database());
        const index = (db.attendances.length + 1).toString();

        db.attendances.push({
            id: index,
            studentId: data.studentId,
            status: data.status as any,
            arrivalTime: data.arrivalTime,
            reason: data.reason,
            createdAt: new Date()
        });
        writeFile(db);
        return db.attendances[Number(index)];
    }

    getAll() {
        const db = JSON.parse(database());
        return db.attendances;
    }

    getOne(attendanceId: string) {
        const db = JSON.parse(database());
        return db.attendances.find((a: any) => a.id === attendanceId) || null;
    }

    getByStudent(studentId: string) {
        const db = JSON.parse(database());
        return db.attendances.filter((a: any) => a.studentId === studentId);
    }

    delete(attendanceId: string): boolean {
        const db = JSON.parse(database());
        const attendances = db.attendances as AttendanceInterface[];

        const index = attendances.findIndex((a: any) => a.id === attendanceId);

        if (index === -1) return false;

        attendances[index].deletedAt = new Date();
        writeFile(db);
        return true;
    }
}
