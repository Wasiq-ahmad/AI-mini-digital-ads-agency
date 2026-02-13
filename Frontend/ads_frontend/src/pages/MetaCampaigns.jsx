
// import { useEffect, useState } from "react";
// import api from "../api/axios";

// export default function MetaCampaigns() {
//   const [campaigns, setCampaigns] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     api
//       .get("/meta/my-meta-campaigns")
//       .then((res) => {
//         setCampaigns(res.data.campaigns || []);
//       })
//       .catch((err) => {
//         setError(err.response?.data?.detail || "Failed to load campaigns");
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const normalizeAdsPreview = (ads_preview) => {
//     if (!ads_preview) return null;

//     // If it's a string → parse it
//     if (typeof ads_preview === "string") {
//       try {
//         return JSON.parse(ads_preview);
//       } catch {
//         return null;
//       }
//     }

//     // If it's already an object
//     return ads_preview;
//   };

//   if (loading) return <p className="text-gray-600">Loading campaigns...</p>;
//   if (error) return <p className="text-red-500">{error}</p>;

//   if (campaigns.length === 0) {
//     return (
//       <div className="bg-white p-6 rounded shadow text-center text-gray-600">
//         No Meta campaigns created yet.
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-6 text-black">
//         My Meta Campaigns
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {campaigns.map((c, idx) => {
//           const adsPreview = normalizeAdsPreview(c.ads_preview);

//           return (
//             <div
//               key={idx}
//               className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
//             >
//               {/* Header */}
//               <div className="flex justify-between items-center mb-3">
//                 <h3 className="font-bold text-lg text-black">
//                   {c.campaign_name}
//                 </h3>

//                 <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-600">
//                   success
//                 </span>
//               </div>

//               {/* Page Info */}
//               <p className="text-sm text-gray-500 mb-3">
//                 Page: <strong>{c.page_name}</strong>
//               </p>

//               {/* ✅ Ad Preview FIXED */}
//               {adsPreview?.headline && adsPreview?.description && (
//                 <div className="bg-gray-50 p-3 rounded mb-3 border">
//                   <p className="text-sm mb-1 text-black">
//                     <strong>Headline:</strong> {adsPreview.headline}
//                   </p>
//                   <p className="text-sm text-black">
//                     <strong>Description:</strong> {adsPreview.description}
//                   </p>
//                 </div>
//               )}

//               {/* Compliance & Quality */}
//               <div className="flex justify-between items-center mt-4">
//                 <div>
//                   <p className="text-sm text-gray-500">Compliance</p>
//                   <p
//                     className={`font-bold ${
//                       c.compliance?.compliance_pass
//                         ? "text-green-600"
//                         : "text-red-600"
//                     }`}
//                   >
//                     {c.compliance?.compliance_pass ? "PASS ✅" : "FAIL ❌"}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-sm text-gray-500">Quality Score</p>
//                   <p className="font-bold text-blue-600 text-lg">
//                     {c.quality?.quality_score ?? "—"} / 100
//                   </p>
//                 </div>
//               </div>

//               {/* Created At */}
//               <p className="text-xs text-gray-400 mt-4">
//                 Created: {new Date(c.created_at).toLocaleString()}
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import api from "../api/axios";

/* =========================
   Keyword UI Component
========================= */
const KeywordSection = ({ title, keywords, highlight = false }) => {
  if (!keywords || keywords.length === 0) return null;

  return (
    <div className="mb-3">
      <p className="text-sm font-semibold text-gray-600 mb-1">{title}</p>
      <div className="flex flex-wrap gap-2">
        {keywords.map((kw, idx) => (
          <span
            key={idx}
            className={`px-3 py-1 rounded-full text-xs font-medium border ${
              highlight
                ? "bg-blue-100 text-blue-700 border-blue-300"
                : "bg-gray-100 text-gray-700 border-gray-300"
            }`}
          >
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
};

/* =========================
   Main Component
========================= */
export default function MetaCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/meta/my-meta-campaigns")
      .then((res) => {
        setCampaigns(res.data.campaigns || []);
      })
      .catch((err) => {
        setError(err.response?.data?.detail || "Failed to load campaigns");
      })
      .finally(() => setLoading(false));
  }, []);

  const normalizeAdsPreview = (ads_preview) => {
    if (!ads_preview) return null;

    if (typeof ads_preview === "string") {
      try {
        return JSON.parse(ads_preview);
      } catch {
        return null;
      }
    }

    return ads_preview;
  };

  /* =========================
     States
  ========================= */
  if (loading) return <p className="text-gray-600">Loading campaigns...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  if (campaigns.length === 0) {
    return (
      <div className="bg-white p-6 rounded shadow text-center text-gray-600">
        No Meta campaigns created yet.
      </div>
    );
  }

  /* =========================
     Render
  ========================= */
  return (
    <div>
      <h2 className="text-xl font-bold mb-6 text-black">
        My Meta Campaigns
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campaigns.map((c, idx) => {
          const adsPreview = normalizeAdsPreview(c.ads_preview);

          return (
            <div
              key={idx}
              className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-lg text-black">
                  {c.campaign_name}
                </h3>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    c.meta_publish_result?.status === "failed"
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {c.meta_publish_result?.status === "failed"
                    ? "failed"
                    : "success"}
                </span>
              </div>

              {/* Page Info */}
              <p className="text-sm text-gray-500 mb-3">
                Page: <strong>{c.page_name}</strong>
              </p>

              {/* Ad Preview */}
              {adsPreview?.headline && adsPreview?.description && (
                <div className="bg-gray-50 p-3 rounded mb-4 border">
                  <p className="text-sm mb-1 text-black">
                    <strong>Headline:</strong> {adsPreview.headline}
                  </p>
                  <p className="text-sm text-black">
                    <strong>Description:</strong> {adsPreview.description}
                  </p>
                </div>
              )}

              {/* Keywords */}
              {c.keywords && (
                <div className="mt-3 border-t pt-3">
                  <KeywordSection
                    title="Selected Phrase"
                    keywords={c.keywords.primary}
                    highlight
                  />
                  <KeywordSection
                    title="Primary Keywords"
                    keywords={c.keywords.secondary}
                  />
                  <KeywordSection
                    title="Long-tail Keywords"
                    keywords={c.keywords.long_tail}
                  />
                </div>
              )}

              {/* Compliance & Quality */}
              <div className="flex justify-between items-center mt-4">
                <div>
                  <p className="text-sm text-gray-500">Compliance</p>
                  <p
                    className={`font-bold ${
                      c.compliance?.compliance_pass
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {c.compliance?.compliance_pass ? "PASS ✅" : "FAIL ❌"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Quality Score</p>
                  <p className="font-bold text-blue-600 text-lg">
                    {c.quality?.quality_score ?? "—"} / 100
                  </p>
                </div>
              </div>

              {/* Created At */}
              <p className="text-xs text-gray-400 mt-4">
                Created: {new Date(c.created_at).toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
