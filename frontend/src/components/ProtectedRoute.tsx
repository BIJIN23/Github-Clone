import { useContext, type ReactNode } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Navigate } from 'react-router';

interface ProtectedRouteType {
    children: ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteType) {
    const auth = useContext(AuthContext);
    if (auth === undefined) {
        throw new Error('AuthProvider is missing')
    }
    const { user, loading, error } = auth;

    if (loading) {
        return <div> Loading .....</div>
    }
    if (error) {
        return (
            <div>
                <h2>{error}</h2>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        )
    }
    if (user === null) {
        return <Navigate to={'/login'} replace />
    }

    return children

}
