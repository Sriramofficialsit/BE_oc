import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const { signin } = useAuth();   // ← now using signin from context

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const role = await signin({ email, password });   // this updates user in context

      const searchParams = new URLSearchParams(location.search);
      const redirect = searchParams.get("redirect");

      if (redirect) {
        navigate(redirect);
      } else if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/staff");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-100 to-green-50">
      {/* Floating icons */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-green-600 animate-float"
            style={{
              fontSize: `${2 + Math.random() * 3}rem`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 15}s`,
            }}
          >
            🍃
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/5 to-transparent"></div>
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-center">
        <h1 className="text-5xl font-bold text-emerald-800 tracking-wider">
          iFrutico
        </h1>
        <p className="text-emerald-600 mt-2 text-lg">
          Admin & Staff Login
        </p>
      </div>
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-emerald-200 overflow-hidden animate-fadeIn">
          <div className="p-10">
            <h2 className="text-center text-3xl font-bold text-emerald-800 mb-8">
              Secure Login
            </h2>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Email Address"
                  className="w-full px-12 py-4 bg-emerald-50/50 border border-emerald-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-emerald-200"
                />
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Password"
                  className="w-full px-12 py-4 bg-emerald-50/50 border border-emerald-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-emerald-200"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold rounded-lg hover:scale-105 transition disabled:opacity-70"
              >
                {isLoading ? "Logging in..." : "LOGIN"}
              </button>
            </form>
            <p className="text-center text-emerald-700 mt-8 text-sm">
              Welcome back to the iFrutico dashboard
            </p>
          </div>
          <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500"></div>
        </div>
      </div>
    </div>
  );
};

export default Admin;