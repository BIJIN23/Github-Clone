import { Router } from "express";
import {
  addProject,
  deleteProject,
  getProjectbyId,
  getProjects,
  updateProject,
} from "../controllers/projectController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);
router.patch("/:id", updateProject);
router.delete("/:id", deleteProject);
router.get("/:id", getProjectbyId);
router.get("/", getProjects);
router.post("/", addProject);
export default router;
