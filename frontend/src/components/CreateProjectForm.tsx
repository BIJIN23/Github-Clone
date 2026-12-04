
import { useState, type FormEvent } from "react";
import type { ProjectStatus } from "../types/project";
import {
    createProjectSchema,
    type CreateProjectInput,
} from "../validators/projectValidator";

interface CreateProjectFormProps {
    onSubmit: (data: CreateProjectInput) => void | Promise<void>;
    onCreate: boolean;
}

export default function CreateProjectForm({
    onSubmit,
    onCreate,
}: CreateProjectFormProps) {

    const [name, setName] = useState("");
    const [projectStatus, setProjectStatus] =
        useState<ProjectStatus>("planning");

    const [errors, setErrors] = useState<Record<string, string>>({});

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const project = {
            name,
            status: projectStatus,
        };

        const result = createProjectSchema.safeParse(project);

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            result.error.issues.forEach((issue) => {
                const field = issue.path[0];

                if (typeof field === "string") {
                    fieldErrors[field] = issue.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        try {
            await onSubmit(result.data);
            setName("");
            setProjectStatus("planning");
        } catch {
            // Parent handles API errors
        }
    }

    return (
        <div className="create-project-form">
            <h2>Create New Project</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="projectName">Project Name</label>

                    <input
                        id="projectName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter project name"
                    />

                    {errors.name && (
                        <p className="form-error">{errors.name}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="projectStatus">Project Status</label>

                    <select
                        id="projectStatus"
                        value={projectStatus}
                        onChange={(e) =>
                            setProjectStatus(e.target.value as ProjectStatus)
                        }
                    >
                        <option value="planning">Planning</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                    </select>

                    {errors.status && (
                        <p className="form-error">{errors.status}</p>
                    )}
                </div>

                <button type="submit" disabled={onCreate}>
                    {onCreate ? "Creating..." : "Create Project"}
                </button>

            </form>
        </div>
    );
}
