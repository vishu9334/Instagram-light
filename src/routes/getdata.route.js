
import { Router } from "express";

import getMe from "../controllers/getMe.controller.js";
const getDataRouter = Router();
import authMiddleware from "../middleware/auth.middleware.js";
getDataRouter.get("/me", authMiddleware, getMe)

export default getDataRouter;