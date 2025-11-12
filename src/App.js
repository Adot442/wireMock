import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link, Navigate} from 'react-router-dom'
import Home from './Home';
import About from './About'
import Login from './Login'
import { useEffect, useState } from "react"


function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    if(storedAuth === "true") {
      setIsAuthenticated(true);
    }
  },[]);

  useEffect(() => {
    localStorage.setItem("isAuthenticated", String(isAuthenticated));
  },[isAuthenticated]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
   <Router> 
      { isAuthenticated && 
        <nav>
          <Link to='/' > Home</Link>
          <Link to='/About'> About</Link>
        </nav> 
      }

      <button onClick={() => setIsAuthenticated(!isAuthenticated)}> Hello </button>

      <Routes>

        <Route 
          path='/login'
          element={ isAuthenticated ?
            <Navigate to='/' replace /> : <Login onLogin={() => handleLogin()}/> } 
        />


        <Route 
          path='/' 
          element={ isAuthenticated ? 
            <Home/> : <Navigate to='/login' replace /> } 
        />

        <Route 
          path='/About'
          element={ isAuthenticated ? 
          <About/> : <Navigate to='/login' replace />} 
        />

      </Routes>
    </Router>
  );
}

export default App;
