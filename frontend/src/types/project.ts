export type ProjectStatus = "planning" | "active" | "completed";

export interface Project {
  id: number;
  name: string;
  status: ProjectStatus;
  ownerId: number;
  createdAt: string;
}
export interface createProjectInput {
  name: string;
  status: ProjectStatus;
}
