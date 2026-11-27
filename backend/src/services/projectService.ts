import { prisma } from "../lib/prisma.js";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "../validators/projectValidator.js";

export async function createProject(data: CreateProjectInput, ownerId: number) {
  const project = await prisma.project.create({
    data: {
      name: data.name,
      status: data.status,
      ownerId: ownerId,
    },
  });
  return project;
}
export async function getProjectById(id: number, ownerId: number) {
  const project = await prisma.project.findFirst({
    where: {
      id: id,
      ownerId: ownerId,
    },
  });
  return project;
}
export async function updateProjectById(
  id: number,
  data: UpdateProjectInput,
  ownerId: number,
) {
  const project = await prisma.project.update({
    where: {
      id: id,
      ownerId: ownerId,
    },
    data: {
      name: data.name,
      status: data.status,
    },
  });
  return project;
}
export async function deleteProjectById(id: number, ownerId: number) {
  const project = await prisma.project.delete({
    where: {
      id: id,
      ownerId: ownerId,
    },
  });
  return project;
}
