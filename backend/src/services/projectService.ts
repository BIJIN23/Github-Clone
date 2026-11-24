import { prisma } from "../lib/prisma.js";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "../validators/projectValidator.js";

export async function createProject(data: CreateProjectInput) {
  const project = await prisma.project.create({
    data: {
      name: data.name,
      status: data.status,
    },
  });
  return project;
}
export async function getProjectById(id: number) {
  const project = await prisma.project.findUnique({
    where: {
      id: id,
    },
  });
  return project;
}
export async function updateProjectById(id: number, data: UpdateProjectInput) {
  const project = await prisma.project.update({
    where: {
      id: id,
    },
    data: {
      name: data.name,
      status: data.status,
    },
  });
  return project;
}
export async function deleteProjectById(id: number) {
  const project = await prisma.project.delete({
    where: {
      id: id,
    },
  });
  return project;
}
