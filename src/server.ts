
import express from "express";
import type {Express,Request,Response} from 'express';
import cors from 'cors';
import dotenv from "dotenv";
dotenv.config();
import { config } from "./config";
import { mainRouter } from "./routes";

const app : Express = express();
app.use(cors());
app.use(express.json());

app.get("/",(req:Request,res:Response)=>{
    res.send("welcome");
});

app.use(config.prefix, mainRouter);

app.use((req:Request,res:Response) =>{
    res.status(404).json({
        message :"route not found"
    })
});

app.listen(config.port,()=>{
    console.log(`The server is running on port : ${config.port}`);
    console.log(`API prefix : ${config.prefix}`);
});

export default app;