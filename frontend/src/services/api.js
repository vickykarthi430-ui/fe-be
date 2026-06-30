const API_BASE_URL = "http://localhost:5000";

function getToken() {
  return localStorage.getItem("token");
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}

export const api = {
  register: (name, email, password) =>
    request("/register", { method: "POST", body: { name, email, password } }),

  login: (email, password) =>
    request("/login", { method: "POST", body: { email, password } }),

  getProfile: () => request("/profile", { auth: true }),

  getBiodata: () => request("/biodata", { auth: true }),

  saveBiodata: (biodata) =>
    request("/biodata", { method: "POST", body: biodata, auth: true }),

  updateBiodata: (biodata) =>
    request("/biodata", { method: "PUT", body: biodata, auth: true }),

  deleteBiodata: () => request("/biodata", { method: "DELETE", auth: true }),
};

export { getToken };
