import type { createProjectInput, Project } from "../types/project";
import type { CreateProjectInput } from "../validators/projectValidator";

export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch("http://localhost:5000/api/projects", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Error");
  }
  const data: { projects: Project[] } = await response.json();
  return data.projects;
}

export async function createProject(
  data: CreateProjectInput,
): Promise<Project> {
  console.log(JSON.stringify(data));
  const response = await fetch("http://localhost:5000/api/projects", {
    method: "POST",
    credentials: "include",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Error");
  }
  const result: { project: Project } = await response.json();
  return result.project;
}

export async function getProjectById(id: number): Promise<Project> {
  const response = await fetch(`http://localhost:5000/api/projects/${id}`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Error");
  }
  const result: { project: Project } = await response.json();
  return result.project;
}

export async function updateProject(
  id: number,
  data: createProjectInput,
): Promise<Project> {
  const response = await fetch(`http://localhost:5000/api/projects/${id}`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Unable to update project");
  }

  const result: { project: Project } = await response.json();

  return result.project;
}

export async function deleteProject(id: number): Promise<void> {
  const response = await fetch(`http://localhost:5000/api/projects/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Unable to delete project");
  }
}
