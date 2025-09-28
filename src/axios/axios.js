import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:7777/",
  baseURL: "http://13.54.205.130:7777/",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });


export default api;
