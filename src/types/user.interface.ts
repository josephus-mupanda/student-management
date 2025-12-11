import { Request } from "express";

export interface UserInterface {
    id :string;
    name : string;
    email : string;
    password :string;
    createdAt : Date;
    updatedAt : Date;
    deletedAt? : Date | null;
}

export interface CreateUserRequesParams extends Request  {
    body : Partial<UserInterface>
}

export interface GetUserRequestParam extends Request {
    params : {
        userId : string;
    }
}