import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000/api/libraryself/user", // Update with your back-end URL
  withCredentials: true, // Send cookies with every request
});

export default api;
