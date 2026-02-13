import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import { getToken, logout } from "../utils/auth";
import api from "../api/axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!getToken()) return navigate("/login");

    api.get("/user/me")
      .then(res => setUser(res.data))
      .catch(() => {
        logout();
        navigate("/login");
      });
  }, []);

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen w-[1260px]">
        <div className="flex justify-between items-center mb-6">
          <p className="text-[15px] text-black font-bold">Welcome, {user.email}</p>
          <button
            onClick={() => { logout(); navigate("/login"); }}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
        <Outlet />
      </div>
    </div>
  );
}

