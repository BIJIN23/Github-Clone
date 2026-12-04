
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { deleteProject, getProjectById, updateProject } from "../api/project";
import type { createProjectInput, ProjectStatus } from "../types/project";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export default function ProjectDetails() {
    const { id } = useParams();
    const projectId = Number(id);
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const isValidId =
        id !== undefined &&
        Number.isSafeInteger(projectId) &&
        projectId > 0;


    const [editing, setEditing] = useState(false);
    const [editName, setEditName] = useState("");
    const [editStatus, setEditStatus] = useState<ProjectStatus>("planning");

    const [confirmDelete, setConfirmDelete] = useState(false);

    const { data: project, isPending, isError, error } = useQuery({
        queryKey: ["projects", projectId],
        queryFn: () => getProjectById(projectId),
        enabled: isValidId
    });

    const updateMutation = useMutation({
        mutationFn: (data: createProjectInput) => updateProject(projectId, data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["projects"]
            })
        }
    })
    const deleteMutation = useMutation({
        mutationFn: () => deleteProject(projectId)
    })

    function handleEdit() {
        if (!project) return;

        setEditName(project.name);
        setEditStatus(project.status);
        setEditing(true);
    }


    async function handleUpdate() {
        if (!project || updateMutation.isPending || deleteMutation.isPending) {
            return;
        }

        const data: createProjectInput = {
            name: editName,
            status: editStatus,
        };

        try {
            await updateMutation.mutateAsync(data);
            setEditing(false);
        } catch {
            // The mutation stores the error in updateMutation.error.
            // Keep the edit form open so the user can retry.
        }
    }

    async function handleDelete() {
        if (!project || deleteMutation.isPending || updateMutation.isPending) {
            return;
        }

        try {
            await deleteMutation.mutateAsync();
            await queryClient.invalidateQueries({
                queryKey: ["projects"],
                refetchType: "none",
            });

            navigate("/dashboard/projects", { replace: true });
        } catch {
            // The mutation stores the error in deleteMutation.error.
            // Stay on the page so the user can retry.
        }
    }

    if (!isValidId) {
        return <p>Invalid project ID.</p>;
    }
    if (isPending) {
        return <div className="project-details-state">Loading...</div>;
    }

    if (error || !project) {
        return (
            <div className="project-details-state">
                <h2>Unable to load project</h2>
                <p>{isError ? error.message : "Project not found"}</p>
                <Link to="/dashboard/projects" className="back-link">
                    Back to Projects
                </Link>
            </div>
        );
    }

    return (
        <main className="project-details-page">

            <Link to="/dashboard/projects" className="back-link">
                ← Back to Projects
            </Link>

            <header className="project-details-header">
                <div>
                    <p className="project-details-label">
                        PROJECT OVERVIEW
                    </p>

                    <h1>{project.name}</h1>

                    <p className="project-details-subtitle">
                        View and manage your project information.
                    </p>
                </div>

                <span className={`status-badge status-${project.status}`}>
                    {project.status}
                </span>
            </header>

            <section className="project-details-grid">

                <article className="project-info-card">
                    <span className="detail-label">Project ID</span>
                    <h3>#{project.id}</h3>
                </article>

                <article className="project-info-card">
                    <span className="detail-label">Project Name</span>

                    {editing ? (
                        <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                        />
                    ) : (
                        <h3>{project.name}</h3>
                    )}
                </article>

                <article className="project-info-card">
                    <span className="detail-label">Project Status</span>

                    {editing ? (
                        <select
                            value={editStatus}
                            onChange={(e) =>
                                setEditStatus(e.target.value as ProjectStatus)
                            }
                        >
                            <option value="planning">Planning</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                        </select>
                    ) : (
                        <h3>{project.status}</h3>
                    )}
                </article>

                <article className="project-info-card">
                    <span className="detail-label">Created On</span>
                    <h3>
                        {new Date(project.createdAt).toLocaleDateString()}
                    </h3>
                </article>

            </section>

            {updateMutation.isError && (
                <div className="dashboard-error" role="alert">
                    {updateMutation.error.message}
                </div>
            )}


            <div className="project-edit-actions">
                {editing ? (
                    <>
                        <button
                            onClick={handleUpdate}
                            disabled={updateMutation.isPending || deleteMutation.isPending}
                        >
                            {updateMutation.isPending ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                            onClick={() => setEditing(false)}
                            disabled={updateMutation.isPending || deleteMutation.isPending}
                            className="cancel-button"
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={handleEdit}
                            disabled={deleteMutation.isPending}
                        >
                            Edit Project
                        </button>

                        <button
                            className="delete-project-button"
                            onClick={() => {
                                setConfirmDelete(true);
                            }}
                            disabled={deleteMutation.isPending}
                        >
                            Delete Project
                        </button>
                    </>
                )}
            </div>

            {confirmDelete && (
                <div className="delete-confirmation" role="alertdialog"
                    aria-labelledby="delete-confirmation-title"
                    aria-describedby="delete-confirmation-description">

                    <div className="delete-confirmation-content">
                        <h3 id="delete-confirmation-title">
                            Delete this project?
                        </h3>

                        <p id="delete-confirmation-description">
                            Are you sure you want to delete
                            <strong> {project.name}</strong>?
                            This action cannot be undone.
                        </p>
                    </div>

                    {deleteMutation.isError && (
                        <p className="delete-error" role="alert">
                            {deleteMutation.error.message}
                        </p>
                    )}

                    <div className="delete-confirmation-actions">
                        <button
                            className="delete-cancel-button"
                            onClick={() => {
                                setConfirmDelete(false);
                            }}
                            disabled={deleteMutation.isPending}
                        >
                            Cancel
                        </button>

                        <button
                            className="delete-confirm-button"
                            onClick={handleDelete}
                            disabled={deleteMutation.isPending || updateMutation.isPending}
                        >
                            {deleteMutation.isPending ? "Deleting..." : "Yes, Delete Project"}
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
