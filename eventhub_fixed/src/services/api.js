import axios from "axios";

const api = axios.create({ baseURL: "https://event-management-backend-1-bltf.onrender.com/" });

export default api;