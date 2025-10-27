import axios from "axios";
import { SERVER_ORIGIN } from "./constants";

type FailedRequest = {
    resolve: (value?: unknown) => void;
    reject: (reason?: any) => void;
};

const getCookie = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);

    if (parts.length === 2) return parts.pop()?.split(";").shift();
};

const API = axios.create({
    baseURL: SERVER_ORIGIN,
    withCredentials: true
});

API.interceptors.request.use((config) => {
    if (config.method === "POST" || config.method === "PUT" || config.method === "DELETE") {
        const csrfToken = getCookie("csrfToken");

        if (csrfToken) {
            config.headers["x-csrf-token"] = csrfToken;
        }
    }

    return config;
}, (error) => {
    return Promise.reject(error);
}
);

let isRefreshing: boolean = false;
let isCSRFTokenRefreshing: boolean = false;
let failedQueue: FailedRequest[] = [];
let csrfFailedQueue: FailedRequest[] = [];

const processQueue = function (error: any, token: string | null = null) {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve(token);
        }
    });
    failedQueue = [];
}

const processCSRFQueue = function (error: any, token: string | null = null) {
    csrfFailedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve(token);
        }
    });
    csrfFailedQueue = [];
}

API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry) {
            const errorCode = error.response.data?.code || "";

            if (errorCode.startsWith("CSRF_")) {
                if (isCSRFTokenRefreshing) {
                    return new Promise((resolve, reject) => {
                        csrfFailedQueue.push({ resolve, reject });
                    })
                        .then(() => API(originalRequest))
                        .catch((err) => Promise.reject(err));
                }

                originalRequest._retry = true;
                isCSRFTokenRefreshing = true;

                try {
                    await API.post("/api/v1/csrf/refresh");
                    processCSRFQueue(null);
                    return API(originalRequest);
                } catch (error) {
                    // console.log("Failed to refresh csrf token: ", error);
                    processCSRFQueue(error, null);
                    return Promise.reject(error);
                } finally {
                    isCSRFTokenRefreshing = false;
                }
            }

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(() => API(originalRequest))
                    .catch((err) => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                await API.post("/api/v1/auth/refresh");
                processQueue(null);
                return API(originalRequest);
            } catch (error) {
                processQueue(error, null);
                return Promise.reject(error);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default API;