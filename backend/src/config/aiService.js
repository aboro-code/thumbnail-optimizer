// Base URL of the FastAPI AI service. Read on every call, so tests and a
// changed environment take effect without a restart. A trailing "/" (easy to
// paste into a hosting dashboard) would produce "//api/v1/..." paths that the
// AI service answers with 404, so it is stripped.
function aiServiceUrl() {
  return (process.env.AI_SERVICE_URL || "http://localhost:8000").trim().replace(/\/+$/, "");
}

module.exports = { aiServiceUrl };
