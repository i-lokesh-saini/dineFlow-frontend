import axios from 'axios'


const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});



// attach token to every request automatically
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// handle global errors (e.g. 401 redirect to login)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default axiosInstance