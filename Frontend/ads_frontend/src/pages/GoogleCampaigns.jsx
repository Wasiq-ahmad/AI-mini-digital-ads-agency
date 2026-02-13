// import { useEffect, useState } from "react";
// import api from "../api/axios";

// export default function GoogleCampaigns() {
//   const [campaigns, setCampaigns] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     api
//       .get("/google/my-google-campaigns")
//       .then((res) => {
//         setCampaigns(res.data.campaigns || []);
//       })
//       .catch((err) => {
//         setError(err.response?.data?.detail || "Failed to load campaigns");
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) return <p className="text-gray-600">Loading campaigns...</p>;
//   if (error) return <p className="text-red-500">{error}</p>;

//   if (campaigns.length === 0) {
//     return (
//       <div className="bg-white p-6 rounded shadow text-center text-gray-600">
//         No Google campaigns created yet.
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-6 text-black">
//         My Google Campaigns
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {campaigns.map((c, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
//           >
//             {/* Header */}
//             <div className="flex justify-between items-center mb-3">
//               <h3 className="font-bold text-lg text-black">
//                 {c.campaign_name}
//               </h3>

//               <span
//                 className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                   c.status === "success"
//                     ? "bg-green-100 text-green-600"
//                     : "bg-red-100 text-red-600"
//                 }`}
//               >
//                 {c.status?.toUpperCase()}
//               </span>
//             </div>

//             {/* Ad Preview */}
//             {c.preview && (
//               <div className="bg-gray-50 p-3 rounded mb-3 text-black">
//                 <p className="text-sm">
//                   <strong>Headline:</strong> {c.preview.headline}
//                 </p>
//                 <p className="text-sm">
//                   <strong>Description:</strong> {c.preview.description}
//                 </p>
//               </div>
//             )}

//             {/* Budget */}
//             <p className="text-sm text-gray-600">
//               <strong>Budget (micros):</strong> {c.budget_micros}
//             </p>

//             {/* Created */}
//             <p className="text-xs text-gray-400 mt-3">
//               Created: {new Date(c.created_at).toLocaleString()}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import api from "../api/axios";

export default function GoogleCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/google/my-google-campaigns")
      .then((res) => {
        setCampaigns(res.data.campaigns || []);
      })
      .catch((err) => {
        setError(err.response?.data?.detail || "Failed to load campaigns");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-gray-600">Loading campaigns...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  if (campaigns.length === 0) {
    return (
      <div className="bg-white p-6 rounded shadow text-center text-gray-600">
        No Google campaigns created yet.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-6 text-black">
        My Google Campaigns
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campaigns.map((c, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
          >
            {/* HEADER */}
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-lg text-black">
                {c.campaign_name}
              </h3>

              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  c.status === "success"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {c.status?.toUpperCase()}
              </span>
            </div>

            {/* PRIMARY PREVIEW */}
            {c.preview && (
              <div className="bg-gray-50 p-3 rounded mb-4 text-black">
                <p className="text-sm mb-1">
                  <strong>Primary Headline:</strong>{" "}
                  {c.preview.headline}
                </p>
                <p className="text-sm">
                  <strong>Primary Description:</strong>{" "}
                  {c.preview.description}
                </p>
              </div>
            )}

            {/* ALL HEADLINES */}
            {c.preview?.all_headlines?.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-sm mb-2 text-gray-700">
                  All Headlines
                </h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-black">
                  {c.preview.all_headlines.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* ALL DESCRIPTIONS */}
            {c.preview?.all_descriptions?.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-sm mb-2 text-gray-700">
                  All Descriptions
                </h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-black">
                  {c.preview.all_descriptions.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* META INFO */}
            <div className="flex justify-between items-center mt-4 text-sm">
              {/* <p className="text-gray-600">
                <strong>Budget:</strong> {c.budget_micros}
              </p> */}
              <p className="text-xs text-gray-400">
                {new Date(c.created_at).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
