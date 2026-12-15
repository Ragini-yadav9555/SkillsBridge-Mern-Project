import express from "express";
import authMiddleware from "../middlewares/authMiddleWare.js";
import asyncHandler from "../utils/asycnHandler.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAlltProjects,
  getProjectDetails,
  applyProject,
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
router.get("/:projectId", asyncHandler(getProjectDetails));
router.post(
  "/apply",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("freelancer")),
  asyncHandler(applyProject),
);
export default router;
