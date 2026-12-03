
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "./Dashboard.css";

export default function DashboardLayout() {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="dashboard-main">
                <Header />
                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
