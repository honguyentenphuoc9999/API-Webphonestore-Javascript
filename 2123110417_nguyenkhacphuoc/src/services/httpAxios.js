import axios from "axios";
import { API_URL } from "./config";

const httpAxios = axios.create({
    baseURL: API_URL,
});
httpAxios.interceptors.response.use(function (response) {
    return response.data;
}, function (error) {
    return Promise.reject(error);
});
export default httpAxios;