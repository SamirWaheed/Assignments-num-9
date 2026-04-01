import {appConfig} from "./config/env.config.js";
import express from "express";
import { globalErrorHandler } from "./middlewares/index.js";
import connectDB from "./database/db.connection.js";

import {userRouter,noteRouter}from './modules/index.js'

const port = appConfig.port;
export default function bootstrap(app) {
    connectDB();

    app.use(express.json());


    app.get("/", (req, res) => {
        res.send("Hello World!");
    });

    app.use('/users',userRouter);
    app.use('/notes',noteRouter);
    
    app.use(globalErrorHandler);
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    })
    console.log(port)
}