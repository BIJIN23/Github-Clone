import { useContext, useState } from "react";
import type { FormEvent } from "react";
import { getCurrentUser, login } from "../api/auth";
import { AuthContext } from "../context/AuthContext";



export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const auth = useContext(AuthContext)
    if (auth === undefined) {
        throw new Error('Error')
    }
    const { loginSuccess } = auth;

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setLoading(true);
        setError(null);

        login({ email, password })
            .then(() => getCurrentUser())
            .then((loggedInUser) => {
                if (!loggedInUser) {
                    throw new Error("Session could not be verified");
                }

                loginSuccess(loggedInUser);
            })
            .catch((err: unknown) => {
                setError(
                    err instanceof Error ? err.message : "Login failed"
                );
            })
            .finally(() => {
                setLoading(false);
            });
    }

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <div className="auth-brand">TeamFlow</div>

                <h1 className="auth-title">Welcome back</h1>

                <p className="auth-subtitle">
                    Sign in to manage your projects
                </p>

                <div className="form-group">
                    <label className="form-label" htmlFor="email">
                        Email Address
                    </label>

                    <input
                        id="email"
                        className="form-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="password">
                        Password
                    </label>

                    <input
                        id="password"
                        className="form-input"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                {error && <div className="form-error">{error}</div>}

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>
            </form>
        </div>
    );
}