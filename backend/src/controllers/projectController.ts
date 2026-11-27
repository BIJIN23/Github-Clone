import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../validators/projectValidator.js";
import {
  createProject,
  deleteProjectById,
  getProjectById,
  updateProjectById,
} from "../services/projectService.js";
import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";

export async function getProjects(req: Request, res: Response): Promise<void> {
  const projects = await prisma.project.findMany({
    where: {
      ownerId: res.locals.user.id,
    },
  });
  res.json({ projects });
}
export async function addProject(req: Request, res: Response): Promise<void> {
  const result = createProjectSchema.safeParse(req.body);

  if (!result.success) {
    throw new AppError("Invalid project data", 400);
  }
  const ownerId = res.locals.user.id;
  const project = await createProject(result.data, ownerId);

  res.status(201).json({
    message: "Project added successfully",
    project,
  });
}
export async function getProjectbyId(
  req: Request,
  res: Response,
): Promise<void> {
  const id = parseId(req.params.id);
  const ownerId = res.locals.user.id;
  const project = await getProjectById(id, ownerId);
  if (!project) {
    throw new AppError("Project Not found ", 404);
  }

  res.status(200).json({ project });
}
export async function updateProject(
  req: Request,
  res: Response,
): Promise<void> {
  const id = parseId(req.params.id);
  const result = updateProjectSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError("Invalid Project data", 400);
  }
  const ownerId = res.locals.user.id;

  const projectExists = await getProjectById(id, ownerId);
  if (!projectExists) {
    throw new AppError("Project does not exists", 404);
  }

  const project = await updateProjectById(id, result.data, ownerId);
  res.status(200).json({ project });
}
export async function deleteProject(
  req: Request,
  res: Response,
): Promise<void> {
  const id = parseId(req.params.id);
  const ownerId = res.locals.user.id;
  const projectExists = await getProjectById(id, ownerId);
  if (!projectExists) {
    throw new AppError("Project does not exists", 404);
  }
  const result = await deleteProjectById(id, ownerId);
  res.status(200).json({
    message: "Project deleted successfully",
    result,
  });
}
