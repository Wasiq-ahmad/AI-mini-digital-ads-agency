import { useState } from "react";
import { signup } from "../api/auth";
import { Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const res = await signup({ email, password });
        setMsg(res.data.msg);
    } catch (err) {
        setMsg(err.response?.data?.detail || "Signup failed");
    }
    };


  return (
        <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 w-[1530px]">
        <div className="bg-white rounded-2xl shadow-2xl p-10 w-96 transform transition duration-500 hover:scale-105">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

            <form onSubmit={handleSubmit} className="flex flex-col">
            <input
                type="email"
                placeholder="Email"
                className="mb-4 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-black"
                onChange={e => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="mb-4 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-black"
                onChange={e => setPassword(e.target.value)}
            />

            <button
                type="submit"
                className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-lg transition shadow-md hover:shadow-lg"
            >
                Signup
            </button>

            {msg && <p className="mt-3 text-sm text-center text-red-500">{msg}</p>}
            </form>

            <p className="text-sm text-gray-500 mt-4 text-center">
            Already have an account? <span className="text-purple-500 cursor-pointer"><Link className="text-blue-600 block mt-4" to="/login">Login</Link></span>
            </p>
        </div>
        </div>
  );
}
