import express from "express";
import authMiddleware from "../middlewares/authMiddleWare.js";
import asycnHandler from "../utils/asycnHandler.js";
import { activeFreelancer, getFreelancerProfile } from "../controllers/freelancerController.js"
const router = express.Router();
router.post("/active", asycnHandler(authMiddleware), asycnHandler(activeFreelancer))
router.get("/:id", asycnHandler(getFreelancerProfile))

export default router;