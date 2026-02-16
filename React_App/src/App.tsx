import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Feedback from "./pages/Feedback";
import AdminDashboard from "./pages/AdminDashboard";
import type { User } from "./dto";

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on page load
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="w-full p-4 bg-gray-100 flex justify-between items-center">
        <div className="space-x-4">
          {!user && (
            <>
              <Link to="/signup" className="hover:underline">Signup</Link>
              <Link to="/login" className="hover:underline">Login</Link>
            </>
          )}
          {user && (
            <>
              <span className="font-semibold">Hello, {user.username}</span>
              <Link to="/feedback" className="hover:underline">Feedback</Link>
              {user.roles.includes("admin") && (
                <Link to="/admin" className="hover:underline">Admin</Link>
              )}
              <button
                onClick={handleLogout}
                className="ml-2 text-red-500 hover:underline"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
