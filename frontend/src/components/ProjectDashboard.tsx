import { useEffect, useState } from "react";
import { fetchProjects } from "../api/project";
import type { Project } from "../types/project";

function ProjectDashboard() {

    const [project, setProject] = useState<Project[]>([]);
    const [loading, setloading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchProjects().then((data) => setProject(data))
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Something went wrong");
            })
            .finally(() => setloading(false))
    }, [])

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
        </div>
    );
}

export default ProjectDashboard