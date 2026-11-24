import { object, z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().trim().min(3),
  status: z.enum(["planning", "active", "completed"]),
});

export const updateProjectSchema = createProjectSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
