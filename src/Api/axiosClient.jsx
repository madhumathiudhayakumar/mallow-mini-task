import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://reqres.in/api/",
  headers: {
    "x-api-key": "reqres_e06f003797e3484fbb32283036bcaf6f",
  },
});

axiosClient.interceptors.request.use((config) => {
  console.log("Request:", config.url);
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosClient;
