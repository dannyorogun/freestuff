// components/Navbar.jsx
import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">FreeStuff</h1>

      <div className="space-x-4">
        <Link to="/home" className="hover:text-gray-300">Home</Link>
        <Link to="/post" className="hover:text-gray-300">Post</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/">Login</Link>
      </div>
    </nav>
  )
}