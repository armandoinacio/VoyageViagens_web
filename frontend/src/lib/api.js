import axios from "axios";

export const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api/v1`;

export const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  //const token = localStorage.getItem("vv_token");
 // if (token) {
    config.headers = config.headers || {};
  //  config.headers.Authorization = `Bearer ${token}`;
 // }
  return config;
});

export default api;
