
import { useState } from "react";
import api from "../api/axios";

const REQUIRED_FIELDS = [
  "developer_token",
  "client_id",
  "client_secret",
  "refresh_token",
  "customer_id",
  "campaign_name",
  "budget_micros",
  "landing_url",
  "target_region",
  "start_time",
  "end_time"
];

export default function GoogleAds() {
  const [form, setForm] = useState({
    developer_token: "",
    client_id: "",
    client_secret: "",
    refresh_token: "",
    customer_id: "",
    login_customer_id: "",
    campaign_name: "",
    budget_micros: "",
    landing_url: "",
    target_region: "",
    start_time: "",
    end_time: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const validateForm = () => {
    const missing = REQUIRED_FIELDS.filter(
      (field) => !form[field] || form[field] === ""
    );

    if (missing.length > 0) {
      return {
        status: "failed",
        error: `Missing required fields: ${missing.join(", ")}`
      };
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // ✅ FRONTEND VALIDATION
    const validationError = validateForm();
    if (validationError) {
      setResult(validationError);
      setLoading(false);
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== "" && value !== null) {
        formData.append(key, value);
      }
    });

    try {
      const res = await api.post("/google/publish-google-ads", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      setResult({
        status: "failed",
        error:
          err.response?.data?.detail ||
          err.response?.data?.error ||
          "Google Ads API error (Invalid token or permission denied)",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-black">
        Create Google Ads Campaign
      </h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white p-6 rounded-xl shadow mb-8 text-black"
      >
        <input name="developer_token" placeholder="Developer Token" onChange={handleChange} className="p-2 border rounded" />
        <input name="client_id" placeholder="Client ID" onChange={handleChange} className="p-2 border rounded" />
        <input name="client_secret" placeholder="Client Secret" onChange={handleChange} className="p-2 border rounded" />
        <input name="refresh_token" placeholder="Refresh Token" onChange={handleChange} className="p-2 border rounded" />

        <input name="customer_id" placeholder="Customer ID" onChange={handleChange} className="p-2 border rounded" />
        <input name="login_customer_id" placeholder="Login Customer ID (Optional)" onChange={handleChange} className="p-2 border rounded" />

        <input name="campaign_name" placeholder="Campaign Name" onChange={handleChange} className="p-2 border rounded" />
        <input name="budget_micros" type="number" placeholder="Budget (micros)" onChange={handleChange} className="p-2 border rounded" />

        <input name="landing_url" placeholder="Landing URL" onChange={handleChange} className="p-2 border rounded col-span-2" />
        <input name="target_region" placeholder="Target Region (US, PK)" onChange={handleChange} className="p-2 border rounded col-span-2" />

        {/* START / END TIME */}
        <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
                Start Date
            </label>
            <input
                name="start_time"
                type="date"
                onChange={handleChange}
                className="p-2 border rounded"
                required
            />
        </div>

        {/* End Date */}
        <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
                End Date
            </label>
            <input
                name="end_time"
                type="date"
                onChange={handleChange}
                className="p-2 border rounded"
                required
            />
        </div>

        <input name="file" type="file" onChange={handleChange} className="p-2 border rounded col-span-2" />

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Publishing..." : "Publish Google Ad"}
        </button>
      </form>

      {/* RESULT */}
      {result && (
        <div className="bg-white p-6 rounded-xl shadow text-black">
          <h3 className="font-bold text-lg mb-4">
            Result:
            <span
              className={`ml-2 font-semibold ${
                result.status === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {result.status.toUpperCase()}
            </span>
          </h3>

          {/* ERROR MESSAGE */}
            {/* ERROR MESSAGE */}
          {result.status === "failed" && (
                <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
                    <p className="font-semibold mb-1">Google Ads Error</p>

                    {/* Google Ads API errors */}
                    {result.google_publish_result?.errors?.length > 0 ? (
                    <ul className="list-disc list-inside text-sm space-y-1">
                        {result.google_publish_result.errors.map((e, i) => (
                        <li key={i}>{e.message}</li>
                        ))}
                    </ul>
                    ) : (
                    <p>Unknown error occurred while publishing the ad.</p>
                    )}
                </div>
            )}

          {/* PREVIEW */}
          {result.ads_preview && (
            <>
              <div className="bg-gray-50 p-4 rounded mb-4">
                <p><strong>Headline:</strong> {result.ads_preview.headline}</p>
                <p><strong>Description:</strong> {result.ads_preview.description}</p>
              </div>

              {result.ads_preview.all_headlines?.length > 0 && (
                <ul className="list-disc list-inside mb-3">
                  {result.ads_preview.all_headlines.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}

              {result.ads_preview.all_descriptions?.length > 0 && (
                <ul className="list-disc list-inside">
                  {result.ads_preview.all_descriptions.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}
            </>
          )}

          {/* TIME */}
          {(result.start_time || result.end_time) && (
            <div className="mt-4 text-sm text-gray-600">
              <p><strong>Start:</strong> {result.start_time}</p>
              <p><strong>End:</strong> {result.end_time}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

