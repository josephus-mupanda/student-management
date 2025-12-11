import { StudentInterface } from "../types";
import { database,writeFile } from "../database";   

export class StudentService {

    createUser = ({
        name,
        age,
        isActive,
    } :{
        name:string;
        age:number;
        isActive:boolean;
    }) : StudentInterface =>{
            const studentTable = JSON.parse(database());
            const index = (studentTable?.students.length + 1).toString();
            studentTable.students.push({
                id: index,
                name,
                age,
                isActive,
                createdAt: new Date(),
            });
            writeFile(studentTable);
            return studentTable.students[Number(index)];
    };

    getAllUser = (): StudentInterface[] => {
        const studentTable = JSON.parse(database());
        const students = studentTable["students"] as StudentInterface[];
        return studentTable.students;
    };

    findUser = ({userId}: {userId: string;}): StudentInterface | boolean => {

        const studentTable = JSON.parse(database());
        const students = studentTable["students"] as StudentInterface[];
        const studentIndex = students.findIndex((va) => va.id == userId);
        if (studentIndex === -1) {
            return false;
        }
        return students[studentIndex];
    };


    updateUser = ({
        userId,
        updateData,
    }: {
        userId: string;
        updateData: Partial<StudentInterface>;
    }): StudentInterface | null => {
        const studentTable = JSON.parse(database());
        const students = studentTable.students as StudentInterface[];

        const index = students.findIndex((s) => s.id === userId);
        if (index === -1) return null;

        students[index] = {
            ...students[index],
            ...updateData,
            updatedAt: new Date(),
        };

        writeFile(studentTable);
        return students[index];
    };

    deleteUser = ({
        userId,
    }: {
        userId: string;
    }): boolean => {
        const studentTable = JSON.parse(database());
        const students = studentTable.students as StudentInterface[];

        const index = students.findIndex((s) => s.id === userId);
        if (index === -1) return false;

        students[index].deletedAt = new Date();
        writeFile(studentTable);
        return true;
    };



}
