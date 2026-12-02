import express from "express";
import authMiddleware from "../middlewares/authMiddleWare.js";
import asyncHandler from "../utils/asycnHandler.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAlltProjects,
} from "../controllers/projectControllers.js";
const router = express.Router();

router.post("/", asyncHandler(authMiddleware), asyncHandler(createProject));
//
router.put("/", asyncHandler(authMiddleware), asyncHandler(updateProject));
router.delete("/", asyncHandler(authMiddleware), asyncHandler(deleteProject));
router.get(
  "/my-projects",
  asyncHandler(authMiddleware),
  asyncHandler(getClientProjects),
);
router.get("/", asyncHandler(getAlltProjects));
export default router;
