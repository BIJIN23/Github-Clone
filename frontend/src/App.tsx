import './App.css'
import ProjectDashboard from './components/projectDashboard'
import Login from './components/Login'
import { useState } from 'react';

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return isLoggedIn ? (
    <ProjectDashboard />
  ) : (
    <Login onLoginSuccess={() => setIsLoggedIn(true)} />
  );
}


export default App