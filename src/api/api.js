import axios from "axios";

const API_BASE = `${import.meta.env.VITE_API_URL}/api`;

const API = axios.create({
  baseURL: API_BASE,
});

export const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});


// Auth APIs
export const authAPI = {
  register: (data) => API.post(`/user/register`, data),
  login: (data) => API.post(`/user/login`, data),
};


// Notice APIs
export const noticeAPI = {
  get: () => API.get(`/notices`, getAuthHeader()),
  getAll: () => API.get(`/notices/all`, getAuthHeader()),
  create: (data) => API.post(`/notices`, data, getAuthHeader()),
};

// Complaint APIs
export const complaintAPI = {
  get: () => API.get(`/complaints`, getAuthHeader()),
  getAll: () => API.get(`/complaints/admin/all`, getAuthHeader()),
  create: (data) => API.post(`/complaints`, data, getAuthHeader()),
  update: (id, data) => API.patch(`/complaints/${id}`, data, getAuthHeader()),
  addComment: (id, data) => API.post(`/complaints/${id}/comment`, data, getAuthHeader()),
};

// Chatbot API
export const chatbotAPI = {
  sendMessage: (message) => API.post(`/chatbot/message`, { message }, getAuthHeader()),
};
