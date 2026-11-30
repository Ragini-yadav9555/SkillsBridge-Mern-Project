import express from "express";
import {register, login, logout, getMe} from "../controllers/authControllers.js"
import asyncHandler from "../utils/asycnHandler.js";
import authMiddleware from "../middlewares/authMiddleWare.js";
const router = express.Router();

router.post("/register", asyncHandler(register) )
router.post("/login", asyncHandler(login) )
router.post("/logout", asyncHandler(logout) )
router.get("/me", asyncHandler(authMiddleware) ,  asyncHandler(getMe) )

export default router;

