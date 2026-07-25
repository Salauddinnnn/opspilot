import axios from "axios";

const api = axios.create({
  baseURL: "http://184.73.170.39:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;