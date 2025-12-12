import api from "./client";

// BACKEND: Hospital endpoints
export const HospitalAPI = {
  list: (params = {}) => api.get("/hospital", { params }).then((r) => r.data.data),
  get: (id) => api.get(`/hospital/${id}`).then((r) => r.data.data),
  create: (payload) => api.post("/hospital", payload).then((r) => r.data.data),
};

// BACKEND: Pharma endpoints
export const PharmaAPI = {
  list: (params = {}) => api.get("/pharma", { params }).then((r) => r.data.data),
  get: (id) => api.get(`/pharma/${id}`).then((r) => r.data.data),
  create: (payload) => api.post("/pharma", payload).then((r) => r.data.data),
};

// BACKEND: Social endpoints
export const SocialAPI = {
  list: (params = {}) => api.get("/social", { params }).then((r) => r.data.data),
  get: (id) => api.get(`/social/${id}`).then((r) => r.data.data),
  create: (payload) => api.post("/social", payload).then((r) => r.data.data),
};

// BACKEND: Summary endpoints
export const SummaryAPI = {
  list: (params = {}) => api.get("/summary", { params }).then((r) => r.data.data),
  getLatest: () => api.get("/summary/latest").then((r) => r.data.data),
  getDistrictTrend: (district) => api.get(`/summary/district/${district}`).then((r) => r.data.data),
};

// BACKEND: Alerts endpoints
export const AlertsAPI = {
  list: (params = {}) => api.get("/alerts", { params }).then((r) => r.data.data),
};


