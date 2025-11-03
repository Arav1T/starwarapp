import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = await login(email, password);
    if (ok) nav("/");
    else setError("Invalid credentials");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-900 via-black to-gray-900 px-4">
      <div
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md 
                   transform transition-all duration-700 ease-out animate-slide-up"
      >
        <h1 className="text-3xl font-extrabold text-center text-green-400 mb-6 tracking-wide">
          Welcome Back
        </h1>
        <form onSubmit={handle}>
          <label className="block mb-2 text-gray-300" htmlFor="email">Email</label>
          <input
            className="w-full p-3 border border-green-700 bg-transparent rounded-lg mb-4 text-white 
                       focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-400"
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="block mb-2 text-gray-300" htmlFor="pass">Password</label>
          <input
            type="password"
            id="pass"
            className="w-full p-3 border border-green-700 bg-transparent rounded-lg mb-4 text-white 
                       focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-400"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-400 mb-3 text-sm">{error}</p>}

          <button
            className="w-full bg-linear-to-r from-green-500 to-green-700 text-white font-semibold 
                       p-3 rounded-lg shadow-lg hover:from-green-600 hover:to-green-800 
                       transition-all duration-300 transform hover:scale-[1.02]"
          >
            Sign in
          </button>

          <p className="mt-5 text-sm text-gray-400 text-center">
            Use <strong>user@test.com</strong> / <strong>123456</strong>
          </p>
        </form>
      </div>

      
    </div>
  );
}
