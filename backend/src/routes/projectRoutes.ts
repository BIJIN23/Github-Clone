import { Router } from "express";
import {
  addProject,
  deleteProject,
  getProjectbyId,
  getProjects,
  updateProject,
} from "../controllers/projectController.js";

const router = Router();

router.patch("/:id", updateProject);
router.delete("/:id", deleteProject);
router.get("/:id", getProjectbyId);
router.get("/", getProjects);
router.post("/", addProject);
export default router;
