
import { Link } from "react-router";

export default function Notfound() {
    return (
        <main className="notfound-page">
            <div className="notfound-card">
                <h1 className="notfound-code">404</h1>

                <h2 className="notfound-title">
                    Page Not Found
                </h2>

                <p className="notfound-description">
                    Sorry, the page you're looking for doesn't
                    exist or may have been moved.
                </p>

                <Link to="/login" className="notfound-link">
                    Back to Login
                </Link>
            </div>
        </main>
    );
}
