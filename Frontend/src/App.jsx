// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./Pages/LoginPage"
import Home from "./pages/Home"
import PostItem from "./pages/PostItem"
import Navbar from "./components/NavBar"
import ProtectedRoute from "./components/ProtectedRoute"
import Dashboard from "./Pages/Dashboard"
import Register from "./Pages/Register"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={
          <ProtectedRoute>
            <Home/>
          </ProtectedRoute>} />
        <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
        <Route path = "/register" element={<Register/>}/>
        
        <Route path="/post" element={<PostItem />} />
      </Routes>
    </Router>
  )
}

export default App