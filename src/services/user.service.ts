import { database, writeFile } from "../database";
import { UserInterface } from "../types" ;

export class UserService {

    createUser(data: {
            name: string;
            email: string;
            password: string;
        }): UserInterface {
    
            const db = JSON.parse(database());
            const index = (db.users.length + 1).toString();
    
            db.users.push({
                id: index,
                name: data.name,
                email: data.email,
                password: data.password,
                createdAt: new Date()
            });
            writeFile(db);
            return db.users[Number(index)];
        }
    
        getAll() {
            const db = JSON.parse(database());
            return db.users;
        }
    
        getOne(userId: string) {
            const db = JSON.parse(database());
            return db.users.find((a: any) => a.id === userId) || null;
        }


        update(userId: string, data: Partial<UserInterface>): UserInterface | null {
            const db = JSON.parse(database());
            const users = db.users;
            const index = users.findIndex((u: any) => u.id === userId);

            if (index === -1) return null;

            users[index] = {
                ...users[index],
                ...data,
                updatedAt: new Date(),
            };

            writeFile(db);
            return users[index];
        }

    
        delete(userId: string): boolean {
            const db = JSON.parse(database());
            const users = db.users as UserInterface[];
    
            const index = users.findIndex((a: any) => a.id === userId);
    
            if (index === -1) return false;
    
            users[index].deletedAt = new Date();
            writeFile(db);
            return true;
        }
}