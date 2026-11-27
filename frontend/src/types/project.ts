export type ProjectStatus = "planning" | "active" | "done";

export interface Project {
  id: number;
  name: string;
  status: ProjectStatus;
  ownerId: number;
  createdAt: string;
}
