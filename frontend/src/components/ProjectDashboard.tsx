import { useContext, useEffect, useState } from "react";
import { createProject, fetchProjects } from "../api/project";
import type { Project } from "../types/project";
import { AuthContext } from "../context/AuthContext";
import CreateProjectForm from "./CreateProjectForm";
import type { CreateProjectInput } from "../validators/projectValidator";


function ProjectDashboard() {

    const [project, setProject] = useState<Project[]>([]);
    const [loading, setloading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loggingout, setLoggingout] = useState<boolean>(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);


    function loadProjects() {
        setloading(true);
        setError(null);
        fetchProjects().then((data) => setProject(data))
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Something went wrong");
            })
            .finally(() => setloading(false))
    }
    useEffect(() => {
        loadProjects();
    }, [])
    const auth = useContext(AuthContext);
    if (auth === undefined) {
        throw new Error('user is not available')
    }
    const { logout } = auth

    async function handleLogout() {
        setLoggingout(true);
        setLogoutError(null);

        try {
            await logout();
        } catch (err: unknown) {
            setLogoutError(
                err instanceof Error
                    ? err.message
                    : "Unable to log out"
            );
        } finally {
            setLoggingout(false);
        }
    }
    async function handleCreateProject(data: CreateProjectInput) {
        try {
            setCreating(true);
            const newProject = await createProject(data);
            setProject((PrevProjects) => [...PrevProjects, newProject]);
        }
        catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to create project"
            );
        }
        finally {
            setCreating(false)
        }
    }
    if (loading) {
        return <div>Loading</div>
    }
    return (
        <main className="dashboard-page">
            <div className="dashboard-container">

                <header className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">My Projects</h1>
                        <p className="dashboard-subtitle">
                            Manage and track your projects
                        </p>
                    </div>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                        disabled={loggingout}
                    >
                        {loggingout ? "Logging out..." : "Logout"}
                    </button>
                </header>

                {logoutError && (
                    <div className="dashboard-error" role="alert">
                        {logoutError}
                    </div>
                )}

                {error && (
                    <div className="dashboard-error" role="alert">
                        {error}
                    </div>
                )}

                <section className="projects-section">
                    <h2 className="projects-heading">Your Projects</h2>

                    {project.length === 0 ? (
                        <div className="empty-state">
                            <h3>No projects yet</h3>
                            <p>Your projects will appear here.</p>
                        </div>
                    ) : (
                        <div className="project-grid">
                            {project.map((p) => (
                                <article className="project-card" key={p.id}>
                                    <div className="project-card-header">
                                        <h3 className="project-name">{p.name}</h3>

                                        <span className={`status-badge status-${p.status}`}>
                                            {p.status}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

            </div>
            <CreateProjectForm onSubmit={handleCreateProject} onCreate={creating} />
        </main>
    );
}

export default ProjectDashboard