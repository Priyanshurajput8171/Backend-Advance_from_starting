import express from 'express'
import http from 'http'
import cors from 'cors'
import 'dotenv/config'
import { connectDb } from './db.js';
import userRouter from './routes/userRoutes.js';

const app = express();

const server = http.createServer(app);
//middleWare 
app.use(express.json({limit : "4mb"}));
app.use(cors());

const PORT = process.env.PORT || 5050
//database
connectDb();
app.use("/api/auth",userRouter);

server.listen(PORT,()=>console.log("server is running on the PORT =",PORT));
