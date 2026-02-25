import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
// Example using React BrowserRouter 
import { Routes,BrowserRouter , Route } from 'react-router-dom';
import Dueno from './components/Dueno'
/*
// Public Route - accessible to everyone
function PublicRoute({ children:RouterProps }) {
  return children;
}

// Private Route - only for authenticated users
function PrivateRoute({ children }) {
  const isAuthenticated = checkAuth(); // Your auth logic
  return isAuthenticated ? children : <Navigate to="/login" />;
}
*/
// Usage in BrowserRouter 
function App() {
  return (
    <BrowserRouter >
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login/>} />
       <Route path="/dashboard" element={<Dashboard/>} />
       <Route path="/dueno" element={<Dueno/>} />
       {/* A wildcard (*) route for handling 404s - optional but recommended */}
        <Route path="*" element={<Login/>} />
      </Routes>
    </BrowserRouter >
  );
}
export default App
