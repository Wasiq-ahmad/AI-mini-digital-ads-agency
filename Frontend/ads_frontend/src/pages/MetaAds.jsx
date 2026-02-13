
// import { useState } from "react";
// import api from "../api/axios";

// export default function MetaAds() {
//   const [form, setForm] = useState({
//     account_id: "",
//     access_token: "",
//     page_id: "",
//     page_name: "",
//     campaign_name: "",
//     budget: "",
//     location: "",
//     start_time: "",
//     end_time: "",
//     landing_url: "",
//     file: null,
//   });

//   const [errors, setErrors] = useState({});
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   /* -------------------- Handlers -------------------- */

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: files ? files[0] : value,
//     }));
//   };

//   /* -------------------- Validation -------------------- */

//   const validateForm = () => {
//     const newErrors = {};

//     // Required fields
//     Object.entries(form).forEach(([key, value]) => {
//       if (key !== "file" && !value) {
//         newErrors[key] = "This field is required";
//       }
//     });

//     // File validation
//     if (!form.file) {
//       newErrors.file = "Image file is required";
//     }

//     // Budget validation
//     if (form.budget && Number(form.budget) <= 0) {
//       newErrors.budget = "Budget must be greater than 0";
//     }

//     // Date validation
//     if (form.start_time && form.end_time) {
//       if (new Date(form.start_time) > new Date(form.end_time)) {
//         newErrors.end_time = "End date must be after start date";
//       }
//     }

//     // URL validation
//     if (form.landing_url) {
//       try {
//         new URL(form.landing_url);
//       } catch {
//         newErrors.landing_url = "Invalid URL format";
//       }
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   /* -------------------- Submit -------------------- */

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setResult(null);

//     if (!validateForm()) {
//       setResult({
//         status: "failed",
//         error: "Please fix the highlighted errors",
//       });
//       return;
//     }

//     setLoading(true);

//     const formData = new FormData();
//     Object.keys(form).forEach((key) => formData.append(key, form[key]));

//     try {
//       const res = await api.post("/meta/publish-meta-ads", formData);
//       setResult(res.data);
//     } catch (err) {
//       setResult({
//         status: "failed",
//         error: err.response?.data?.error || err.message,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* -------------------- UI -------------------- */

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-6 text-black">
//         Create Meta Ads Campaign
//       </h2>

//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-2 gap-4 mb-6 text-black"
//       >
//         {[
//           ["account_id", "Account ID"],
//           ["access_token", "Access Token"],
//           ["page_id", "Page ID"],
//           ["page_name", "Page Name"],
//           ["campaign_name", "Campaign Name"],
//           ["location", "Location"],
//           ["landing_url", "https://www.example.com"],
//         ].map(([name, label]) => (
//           <div key={name}>
//             <input
//               name={name}
//               placeholder={label}
//               onChange={handleChange}
//               className={`p-2 border rounded w-full ${
//                 errors[name] ? "border-red-500" : ""
//               }`}
//             />
//             {errors[name] && (
//               <p className="text-red-500 text-sm">{errors[name]}</p>
//             )}
//           </div>
//         ))}

//         {/* Budget */}
//         <div>
//           <input
//             name="budget"
//             type="number"
//             placeholder="Budget"
//             onChange={handleChange}
//             className={`p-2 border rounded w-full ${
//               errors.budget ? "border-red-500" : ""
//             }`}
//           />
//           {errors.budget && (
//             <p className="text-red-500 text-sm">{errors.budget}</p>
//           )}
//         </div>

//         {/* Start Date */}
//         <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Start-Date
//             </label>
//           <input
//             name="start_time"
//             placehoder="start-time"
//             type="date"
//             onChange={handleChange}
//             className={`p-2 border rounded w-full ${
//               errors.start_time ? "border-red-500" : ""
//             }`}
//           />
//           {errors.start_time && (
//             <p className="text-red-500 text-sm">{errors.start_time}</p>
//           )}
//         </div>

//         {/* End Date */}
//         <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//                 End-Date
//             </label>
//           <input
//             name="end_time"
//             placehoder="end-time"
//             type="date"
//             onChange={handleChange}
//             className={`p-2 border rounded w-full ${
//               errors.end_time ? "border-red-500" : ""
//             }`}
//           />
//           {errors.end_time && (
//             <p className="text-red-500 text-sm">{errors.end_time}</p>
//           )}
//         </div>

//         {/* File */}
//         <div className="col-span-2">
//           <input
//             name="file"
//             type="file"
//             onChange={handleChange}
//             className={`p-2 border rounded w-full ${
//               errors.file ? "border-red-500" : ""
//             }`}
//           />
//           {errors.file && (
//             <p className="text-red-500 text-sm">{errors.file}</p>
//           )}
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
//         >
//           {loading ? "Posting..." : "Post Campaign"}
//         </button>
//       </form>

//       {/* -------------------- RESULT -------------------- */}

//       {result && (
//         <div className="bg-white shadow p-4 rounded text-black">
//           <h3 className="font-bold text-lg mb-3">
//             Result:
//             <span
//               className={`ml-2 ${
//                 result.status === "success"
//                   ? "text-green-600"
//                   : "text-red-600"
//               }`}
//             >
//               {result.status.toUpperCase()}
//             </span>
//           </h3>

//           {result.error && (
//             <p className="text-red-500 mb-3">{result.error}</p>
//           )}

//           {result.ads_preview && (
//             <div className="border p-3 rounded mb-3 bg-gray-50">
//               <p>
//                 <strong>Headline:</strong> {result.ads_preview.headline}
//               </p>
//               <p>
//                 <strong>Description:</strong>{" "}
//                 {result.ads_preview.description}
//               </p>
//             </div>
//           )}

//           {result.compliance && (
//             <div className="border p-3 rounded mb-3 flex justify-between">
//               <span className="font-semibold">Compliance</span>
//               <span
//                 className={`font-bold ${
//                   result.compliance.compliance_pass
//                     ? "text-green-600"
//                     : "text-red-600"
//                 }`}
//               >
//                 {result.compliance.compliance_pass ? "PASS ✅" : "FAIL ❌"}
//               </span>
//             </div>
//           )}

//           {result.quality && (
//             <div className="border p-3 rounded">
//               <p className="font-semibold mb-1">Quality Score</p>
//               <div className="flex items-center gap-2">
//                 <span className="text-2xl font-bold text-blue-600">
//                   {result.quality.quality_score}
//                 </span>
//                 <span className="text-gray-500">/ 100</span>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }








import { useState } from "react";
import api from "../api/axios";

export default function MetaAds() {
  const [form, setForm] = useState({
    account_id: "",
    access_token: "",
    page_id: "",
    page_name: "",
    campaign_name: "",
    budget: "",
    location: "",
    start_time: "",
    end_time: "",
    landing_url: "",
    file: null,
  });

  // Visibility state for secure fields
  const [showField, setShowField] = useState({
    account_id: false,
    access_token: false,
    page_id: false,
  });

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  /* -------------------- Handlers -------------------- */

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const toggleVisibility = (field) => {
    setShowField((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  /* -------------------- Validation -------------------- */

  const validateForm = () => {
    const newErrors = {};

    Object.entries(form).forEach(([key, value]) => {
      if (key !== "file" && !value) {
        newErrors[key] = "This field is required";
      }
    });

    if (!form.file) {
      newErrors.file = "Image file is required";
    }

    if (form.budget && Number(form.budget) <= 0) {
      newErrors.budget = "Budget must be greater than 0";
    }

    if (form.start_time && form.end_time) {
      if (new Date(form.start_time) > new Date(form.end_time)) {
        newErrors.end_time = "End date must be after start date";
      }
    }

    if (form.landing_url) {
      try {
        new URL(form.landing_url);
      } catch {
        newErrors.landing_url = "Invalid URL format";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* -------------------- Submit -------------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);

    if (!validateForm()) {
      setResult({
        status: "failed",
        error: "Please fix the highlighted errors",
      });
      return;
    }

    setLoading(true);

    const formData = new FormData();
    Object.keys(form).forEach((key) =>
      formData.append(key, form[key])
    );

    try {
      const res = await api.post("/meta/publish-meta-ads", formData);
      setResult(res.data);
    } catch (err) {
      setResult({
        status: "failed",
        error: err.response?.data?.error || err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- UI -------------------- */

  return (
    <div>
      <h2 className="text-xl font-bold mb-6 text-black">
        Create Meta Ads Campaign
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 mb-6 text-black"
      >
        {[
          ["account_id", "Account ID"],
          ["access_token", "Access Token"],
          ["page_id", "Page ID"],
          ["page_name", "Page Name"],
          ["campaign_name", "Campaign Name"],
          ["location", "Location"],
          ["landing_url", "https://www.example.com"],
        ].map(([name, label]) => {
          const isSecure =
            name === "account_id" ||
            name === "access_token" ||
            name === "page_id";

          return (
            <div key={name} className="relative">
              <input
                name={name}
                type={
                  isSecure
                    ? showField[name]
                      ? "text"
                      : "password"
                    : "text"
                }
                placeholder={label}
                value={form[name]}
                onChange={handleChange}
                className={`p-2 pr-10 border rounded w-full ${
                  errors[name] ? "border-red-500" : ""
                }`}
              />

              {isSecure && (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleVisibility(name)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && toggleVisibility(name)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 
                            cursor-pointer 
                            text-gray-500 hover:text-gray-700"
                >
                  {showField[name] ? "🙈" : "👁"}
                </div>
              )}

              {errors[name] && (
                <p className="text-red-500 text-sm">
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}

        {/* Budget */}
        <div>
          <input
            name="budget"
            type="number"
            placeholder="Budget"
            value={form.budget}
            onChange={handleChange}
            className={`p-2 border rounded w-full ${
              errors.budget ? "border-red-500" : ""
            }`}
          />
          {errors.budget && (
            <p className="text-red-500 text-sm">
              {errors.budget}
            </p>
          )}
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start-Date
          </label>
          <input
            name="start_time"
            type="date"
            value={form.start_time}
            onChange={handleChange}
            className={`p-2 border rounded w-full ${
              errors.start_time ? "border-red-500" : ""
            }`}
          />
          {errors.start_time && (
            <p className="text-red-500 text-sm">
              {errors.start_time}
            </p>
          )}
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End-Date
          </label>
          <input
            name="end_time"
            type="date"
            value={form.end_time}
            onChange={handleChange}
            className={`p-2 border rounded w-full ${
              errors.end_time ? "border-red-500" : ""
            }`}
          />
          {errors.end_time && (
            <p className="text-red-500 text-sm">
              {errors.end_time}
            </p>
          )}
        </div>

        {/* File */}
        <div className="col-span-2">
          <input
            name="file"
            type="file"
            onChange={handleChange}
            className={`p-2 border rounded w-full ${
              errors.file ? "border-red-500" : ""
            }`}
          />
          {errors.file && (
            <p className="text-red-500 text-sm">
              {errors.file}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Posting..." : "Post Campaign"}
        </button>
      </form>

      {/* -------------------- RESULT -------------------- */}

      {result && (
        <div className="bg-white shadow p-4 rounded text-black">
          <h3 className="font-bold text-lg mb-3">
            Result:
            <span
              className={`ml-2 ${
                result.status === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {result.status.toUpperCase()}
            </span>
          </h3>

          {result.error && (
            <p className="text-red-500 mb-3">
              {result.error}
            </p>
          )}

          {result.ads_preview && (
            <div className="border p-3 rounded mb-3 bg-gray-50">
              <p>
                <strong>Headline:</strong>{" "}
                {result.ads_preview.headline}
              </p>
              <p>
                <strong>Description:</strong>{" "}
                {result.ads_preview.description}
              </p>
            </div>
          )}

          {result.compliance && (
            <div className="border p-3 rounded mb-3 flex justify-between">
              <span className="font-semibold">
                Compliance
              </span>
              <span
                className={`font-bold ${
                  result.compliance.compliance_pass
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {result.compliance.compliance_pass
                  ? "PASS ✅"
                  : "FAIL ❌"}
              </span>
            </div>
          )}

          {result.quality && (
            <div className="border p-3 rounded">
              <p className="font-semibold mb-1">
                Quality Score
              </p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-blue-600">
                  {result.quality.quality_score}
                </span>
                <span className="text-gray-500">
                  / 100
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

