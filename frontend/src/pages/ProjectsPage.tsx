import { Outlet } from "react-router";

export default function ProjectsPage() {
    return (
        <section>
            <h1>All Projects</h1>
            <p>Manage all your projects here.</p>
            <Outlet />
        </section>
    );
}
