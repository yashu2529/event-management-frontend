import axios from "axios";

const api = axios.create({
  baseURL: "https://event-management-backend-2-u5zl.onrender.com/"
});

export default api;