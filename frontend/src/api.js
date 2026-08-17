const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("villageFarmerToken");

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const authApi = {
  register: (payload) =>
    apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  me: () => apiRequest("/auth/me"),
};

export const ownerApi = {
  list: (category) => apiRequest(`/owners/${category}`),
  get: (category, id) => apiRequest(`/owners/${category}/${id}`),
  create: (category, payload) =>
    apiRequest(`/owners/${category}`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (category, id, payload) =>
    apiRequest(`/owners/${category}/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  remove: (category, id) =>
    apiRequest(`/owners/${category}/${id}`, {
      method: "DELETE",
    }),
};
