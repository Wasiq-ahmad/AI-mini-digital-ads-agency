



// import { Link, useLocation } from "react-router-dom";

// export default function Sidebar() {
//   const location = useLocation();

//   const isMeta = location.pathname.startsWith("/dashboard/meta");

//   return (
//     <div className="w-64 bg-gray-800 text-white min-h-screen p-6">
//       <h2 className="text-2xl font-bold mb-8">Dashboard</h2>

//       {/* Meta Ads */}
//       <div className="mb-4">
//         <Link
//           to="/dashboard/meta"
//           className={`block px-4 py-2 rounded hover:bg-gray-700 transition ${
//             location.pathname === "/dashboard/meta"
//               ? "bg-gray-700 font-semibold"
//               : ""
//           }`}
//         >
//           Meta Ads
//         </Link>

//         {/* Meta sub routes */}
//         {isMeta && (
//           <div className="ml-4 mt-2 space-y-2">
//             <Link
//               to="/dashboard/meta"
//               className="block text-sm text-gray-300 hover:text-white"
//             >
//               ➜ Create Campaign
//             </Link>
//             <Link
//               to="/dashboard/meta/campaigns"
//               className={`block text-sm hover:text-white ${
//                 location.pathname.includes("campaigns")
//                   ? "text-white font-semibold"
//                   : "text-gray-300"
//               }`}
//             >
//               ➜ My Campaigns
//             </Link>
//           </div>
//         )}
//       </div>

//       {/* Google Ads (future) */}
//       <Link
//         to="/dashboard/google"
//         className="block px-4 py-2 rounded hover:bg-gray-700 transition"
//       >
//         Google Ads
//       </Link>
//     </div>
//   );
// }




import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const isMeta = location.pathname.startsWith("/dashboard/meta");
  const isGoogle = location.pathname.startsWith("/dashboard/google");

  const linkBase =
    "block px-4 py-2 rounded hover:bg-gray-700 transition";

  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-8">Dashboard</h2>

      {/* ================= META ADS ================= */}
      <div className="mb-6">
        <Link
          to="/dashboard/meta"
          className={`${linkBase} ${
            isMeta ? "bg-gray-700 font-semibold" : ""
          }`}
        >
          Meta Ads
        </Link>

        {isMeta && (
          <div className="ml-5 mt-2 space-y-2">
            <Link
              to="/dashboard/meta"
              className={`block text-sm ${
                location.pathname === "/dashboard/meta"
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              ➜ Create Campaign
            </Link>

            <Link
              to="/dashboard/meta/campaigns"
              className={`block text-sm ${
                location.pathname.includes("/meta/campaigns")
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              ➜ My Campaigns
            </Link>
          </div>
        )}
      </div>

      {/* ================= GOOGLE ADS ================= */}
      <div>
        <Link
          to="/dashboard/google"
          className={`${linkBase} ${
            isGoogle ? "bg-gray-700 font-semibold" : ""
          }`}
        >
          Google Ads
        </Link>

        {isGoogle && (
          <div className="ml-5 mt-2 space-y-2">
            <Link
              to="/dashboard/google"
              className={`block text-sm ${
                location.pathname === "/dashboard/google"
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              ➜ Create Campaign
            </Link>

            <Link
              to="/dashboard/google/campaigns"
              className={`block text-sm ${
                location.pathname.includes("/google/campaigns")
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              ➜ My Campaigns
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
