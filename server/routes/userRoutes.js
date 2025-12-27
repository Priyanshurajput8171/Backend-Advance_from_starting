import express from 'express'
import { login, signUser } from "../controllers/user.js"

const userRouter = express.Router();

userRouter.post("/signup",signUser);
userRouter.post("/login",login);

export default userRouter;

