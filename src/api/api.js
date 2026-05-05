import axios from "axios";

const api = axios.create({baseURL : "https://lifeos-xe7r.onrender.com/api/"});

api.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");

     console.log("TOKEN:", token);

    if(token){
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default api;