import axios from "axios";

const customAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "X-Api-Key": import.meta.env.VITE_API_KEY,
    "Content-Type": "application/json",
  },
});

export default customAxiosInstance;
