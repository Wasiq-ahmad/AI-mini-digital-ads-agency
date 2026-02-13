// import { useState } from "react";
// import { login } from "../api/auth";
// import { saveToken } from "../utils/auth";
// import { useNavigate, Link } from "react-router-dom";
 
// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//         const res = await login({ email, password }); // form data sent automatically
//         saveToken(res.data.access_token);
//         navigate("/dashboard");
//     } catch (err) {
//         console.log(err.response?.data); // inspect the error

//         alert(err.response?.data?.detail || "Login failed");
//     }
//     };

//   return (
//         <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 w-[1530px]">
//         <div className="bg-white rounded-2xl shadow-2xl p-10 w-96 transform transition duration-500 hover:scale-105">
//             <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>

//             <form onSubmit={handleLogin} className="flex flex-col">
//             <input
//                 type="email"
//                 placeholder="Email"
//                 className="mb-4 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-black"
//                 onChange={e => setEmail(e.target.value)}
//             />

//             <input
//                 type="password"
//                 placeholder="Password"
//                 className="mb-4 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-black"
//                 onChange={e => setPassword(e.target.value)}
//             />

//             <button
//                 type="submit"
//                 className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-lg transition shadow-md hover:shadow-lg"
//             >
//                 Login
//             </button>
//             </form>

//             <p className="text-sm text-gray-500 mt-4 text-center">
//             Don't have an account? <span className="text-purple-500 cursor-pointer"><Link className="text-blue-600 block mt-4" to="/signup">Signup</Link></span>
//             </p>
//         </div>
//         </div>
//   );
// }



import { useState } from "react";
import { login, forgotPassword } from "../api/auth";
import { saveToken } from "../utils/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); // for forgot password messages
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password });
      saveToken(res.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email to reset password");
      return;
    }
    try {
      const res = await forgotPassword(email);
      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.detail || "Error sending reset email");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 w-[1530px]">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-96 transform transition duration-500 hover:scale-105">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>

        <form onSubmit={handleLogin} className="flex flex-col">
          <input
            type="email"
            placeholder="Email"
            className="mb-4 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-black"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="mb-4 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-black"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-lg transition shadow-md hover:shadow-lg"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-right mt-2 cursor-pointer text-blue-600 hover:underline" onClick={handleForgotPassword}>
          Forgot Password?
        </p>

        {msg && <p className="text-sm text-green-600 mt-2 text-center">{msg}</p>}

        <p className="text-sm text-gray-500 mt-4 text-center">
          Don't have an account? <Link className="text-blue-600" to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}
