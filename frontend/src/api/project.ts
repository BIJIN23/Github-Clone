import type { Project } from "../types/project";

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
