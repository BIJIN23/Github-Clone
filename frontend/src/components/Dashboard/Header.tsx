import { useAuth } from "../../context/AuthContext";

export default function Header() {
    const { user } = useAuth();

    return (
        <header className="dashboard-top-header">
            <div>
                <h2>Workspace</h2>
                <p>Welcome back, {user?.name}!</p>
            </div>

            <div className="header-actions">
                <button className="notification-btn" aria-label="Notifications">
                    ♧
                </button>

                <div className="header-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>
            </div>
        </header>
    );
}
