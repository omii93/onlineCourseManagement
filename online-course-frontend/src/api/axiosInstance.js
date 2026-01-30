import axios from "axios";

/**
 * Global Axios instance
 * All API calls will go through API Gateway
 */
const axiosInstance = axios.create({
    baseURL: "http://localhost:1234", // API Gateway
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;
