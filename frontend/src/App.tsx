import './App.css'
import ProjectDashboard from './components/ProjectDashboard';
import Login from './components/Login'
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

function App() {

  const auth = useContext(AuthContext)
  if (auth === undefined) {
    throw new Error("AuthProvider is missing");
  }
  const { user, loading, error, loginSuccess } = auth;
  if (loading) {
    return <div>Loading ... </div>
  }
  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }
  return user ? (
    <ProjectDashboard />
  ) : (
    <Login onLoginSuccess={loginSuccess} />
  );
}


export default App