import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/api/auth",
  withCredentials: true,
});
export default api;
