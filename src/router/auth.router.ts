import { Router } from "express";
import { validateLogin, validateRegister } from "../validation/auth.validator";
import { loginUser, registerUser } from "../controllers/auth.controller";

export const authRouter : Router = Router();
authRouter.post('/register',validateRegister,registerUser)
authRouter.post('login',validateLogin,loginUser)