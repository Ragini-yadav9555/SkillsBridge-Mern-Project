import express from "express";
import authMiddleware from "../middlewares/authMiddleWare.js";
import asycnHandler from "../utils/asycnHandler.js";
import {
  activeFreelancer,
  getFreelancerProfile,
} from "../controllers/freelancerController.js";
import upload from "../config/upload.js";
const router = express.Router();
router.post(
  "/active",
  asycnHandler(authMiddleware),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asycnHandler(activeFreelancer),
);
router.get("/:id", asycnHandler(getFreelancerProfile));

export default router;
