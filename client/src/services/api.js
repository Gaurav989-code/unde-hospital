const API_URL = "https://undehospitalserver.onrender.com/api";
const request = async (url, method = "GET", body = null, config = {}) => {
  const token = localStorage.getItem("hospitalToken");

  const params = new URLSearchParams(config.params || {}).toString();

  const response = await fetch(
    `${API_URL}${url}${params ? `?${params}` : ""}`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },
      ...(body && {
        body: JSON.stringify(body),
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || "API request failed");

    error.response = {
      status: response.status,
      data,
    };

    throw error;
  }

  return { data };
};

const api = {
  get: (url, config) => request(url, "GET", null, config),
  post: (url, body) => request(url, "POST", body),
  put: (url, body) => request(url, "PUT", body),
};

export default api;
