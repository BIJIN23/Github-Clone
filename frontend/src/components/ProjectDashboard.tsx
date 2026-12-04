import { useContext, useState } from "react";
import { createProject, fetchProjects } from "../api/project";
import { AuthContext } from "../context/AuthContext";
import CreateProjectForm from "./CreateProjectForm";
import type { CreateProjectInput } from "../validators/projectValidator";
import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export default function ProjectDashboard() {

    const [loggingout, setLoggingout] = useState<boolean>(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);

    const queryClient = useQueryClient();

    const { data: Projects = [], isPending, isError, error: queryError } = useQuery({
        queryKey: ["projects"],
        queryFn: fetchProjects
    })

    const createMutation = useMutation({
        mutationFn: createProject,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['projects']
            })
        }
    });
    const auth = useContext(AuthContext);
    if (auth === undefined) {
        throw new Error('user is not available')
    }
    const { logout } = auth;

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
        await createMutation.mutateAsync(data);
    }

    if (isPending) {
        return <p>Loading projects...</p>;
    }
    if (isError) {
        return <p>{queryError.message}</p>;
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

                {isError && (
                    <div className="dashboard-error" role="alert">
                        {createMutation.error?.message}
                    </div>
                )}

                <section className="projects-section">
                    <h2 className="projects-heading">Your Projects</h2>

                    {Projects.length === 0 ? (
                        <div className="empty-state">
                            <h3>No projects yet</h3>
                            <p>Your projects will appear here.</p>
                        </div>
                    ) : (
                        <div className="project-grid">
                            {Projects.map((p) => (
                                <Link to={`/dashboard/projects/${p.id}`} key={p.id}>
                                    <article className="project-card" >
                                        <div className="project-card-header">
                                            <h3 className="project-name">{p.name}</h3>

                                            <span className={`status-badge status-${p.status}`}>
                                                {p.status}
                                            </span>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

            </div>
            <CreateProjectForm onSubmit={handleCreateProject} onCreate={createMutation.isPending} />
        </main>
    );
}