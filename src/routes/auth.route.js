import { Router } from "express";

import {
  registerValidator,
  loginValidation,
} from "../validators/auth.validator.js";
import { register, login, googleAuth } from "../controllers/auth.controller.js";
import passport from "passport";
const authRouter = Router();

authRouter.post("/register", registerValidator, register);
authRouter.post("/login", loginValidation, login);


authRouter.get(
  "/google",
 passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Google Callback — state se decide karega register ya login
authRouter.get(
  "/google/auth/callback",
   passport.authenticate('google', { session: false }), googleAuth
);

export default authRouter;
