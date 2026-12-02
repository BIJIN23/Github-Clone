import { useContext, useEffect, useState } from "react";
import { fetchProjects } from "../api/project";
import type { Project } from "../types/project";
import { AuthContext } from "../context/AuthContext";

function ProjectDashboard() {

    const [project, setProject] = useState<Project[]>([]);
    const [loading, setloading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [loggingout, setLoggingout] = useState<boolean>(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);


    useEffect(() => {
        fetchProjects().then((data) => setProject(data))
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Something went wrong");
            })
            .finally(() => setloading(false))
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

    if (error) {
        return <div>{error}</div>
    }
    if (loading) {
        return <div>Loading</div>
    }

    return (
        <div>
            <h1>My Projects</h1>

            {project.map((p) => (
                <div key={p.id}>
                    <h3>{p.name}</h3>
                    <p>Status: {p.status}</p>
                </div>
            ))}
            <button onClick={handleLogout} disabled={loggingout}>
                {loggingout ? "Logging out..." : "Logout"}
            </button>
            {logoutError && <p role="alert">{logoutError}</p>}
        </div>
    );
}

export default ProjectDashboard