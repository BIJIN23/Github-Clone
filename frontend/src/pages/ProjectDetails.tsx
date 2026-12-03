
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { getProjectById, updateProject } from "../api/project";
import type { createProjectInput, Project, ProjectStatus } from "../types/project";

export default function ProjectDetails() {
    const { id } = useParams();
    const projectId = Number(id);

    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [editing, setEditing] = useState(false);
    const [editName, setEditName] = useState("");
    const [editStatus, setEditStatus] = useState<ProjectStatus>("planning");

    const [updating, setUpdating] = useState(false);
    const [updateError, setUpdateError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        if (!Number.isSafeInteger(projectId) || projectId <= 0) {
            setError("Invalid project ID");
            setLoading(false);
            return () => {
                active = false;
            };
        }

        setLoading(true);
        setError(null);
        setProject(null);

        getProjectById(projectId)
            .then((data) => {
                if (active) setProject(data);
            })
            .catch((err: unknown) => {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to fetch project"
                    );
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [projectId]);

    function handleEdit() {
        if (!project) return;

        setEditName(project.name);
        setEditStatus(project.status);
        setUpdateError(null);
        setEditing(true);
    }

    async function handleUpdate() {
        if (!project) return;

        const data: createProjectInput = {
            name: editName,
            status: editStatus,
        };

        try {
            setUpdating(true);
            setUpdateError(null);

            const updatedProject = await updateProject(
                project.id,
                data
            );

            setProject(updatedProject);
            setEditing(false);

        } catch (err: unknown) {
            setUpdateError(
                err instanceof Error
                    ? err.message
                    : "Unable to update project"
            );
        } finally {
            setUpdating(false);
        }
    }

    if (loading) {
        return <div className="project-details-state">Loading...</div>;
    }

    if (error || !project) {
        return (
            <div className="project-details-state">
                <h2>Unable to load project</h2>
                <p>{error || "Project not found"}</p>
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

            {updateError && (
                <div className="dashboard-error" role="alert">
                    {updateError}
                </div>
            )}

            <div className="project-edit-actions">

                {editing ? (
                    <>
                        <button
                            onClick={handleUpdate}
                            disabled={updating}
                        >
                            {updating ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                            onClick={() => setEditing(false)}
                            disabled={updating}
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <button onClick={handleEdit}>
                        Edit Project
                    </button>
                )}

            </div>

        </main>
    );
}
