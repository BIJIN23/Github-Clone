import { useContext, type ReactNode } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Navigate } from 'react-router';

interface PublicRouteType {
    children: ReactNode
}

export default function PublicRoute({ children }: PublicRouteType) {
    const auth = useContext(AuthContext);
    if (auth === undefined) {
        throw new Error('AuthProvider is missing')
    }
    const { user, loading, error } = auth;

    if (loading) {
        return <div> checking .....</div>
    }
    if (error) {
        return (
            <div>
                <h2>{error}</h2>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        )
    }
    if (user) {
        return <Navigate to={'/dashboard'} replace />
    }

    return children

}
