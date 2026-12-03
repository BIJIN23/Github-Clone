
import { NavLink } from "react-router";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
    const { user } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="brand-icon">T</span>
                <span>TeamFlow</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">WORKSPACE</p>

                <nav className="sidebar-nav">
                    <NavLink
                        to="/dashboard"
                        end
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        <span>▦</span>
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/dashboard/projects"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        <span>▤</span>
                        Projects
                    </NavLink>

                    <NavLink
                        to="/dashboard/settings"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        <span>⚙</span>
                        Settings
                    </NavLink>
                </nav>
            </div>

            <div className="sidebar-user">
                <div className="user-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>

                <div className="user-info">
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                </div>
            </div>
        </aside>
    );
}
