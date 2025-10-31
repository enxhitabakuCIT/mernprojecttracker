import { ServiceResponse } from '../utils/ServiceResponse.js';
import {API_ERROR} from "../constants/errors.js";

class ApiService {
    constructor() {
        this.baseURL = import.meta.env.VITE_API_URL;
        this.token = null;
        this.onLogoutCallback = null;
    }

    setLogoutCallback(callback) {
        this.onLogoutCallback = callback;
    }

    setToken(token) {
        this.token = token;
    }

    clearToken() {
        this.token = null;
    }

    async request(path, options = {}) {
        const url = `${this.baseURL}${path}`;
        const config = {
            method: options.method || 'GET',
            headers: { 'Content-Type': 'application/json' },
            ...options,
        };

        if (this.token) {
            config.headers.Authorization = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, config);
            if (response.status === 401) {
                console.warn("Unauthorized API call. Token is invalid or expired. Logging out.");
                if (this.onLogoutCallback) {
                    this.onLogoutCallback();
                }
                return ServiceResponse.failure({code: API_ERROR.UNAUTHORIZED.code, message:  API_ERROR.UNAUTHORIZED.message});
            }

            const json = await response.json();

            if (json.ok) {
                return ServiceResponse.success(json.data);
            } else {
                console.error('An error occurred while requesting data.');
                return ServiceResponse.failure({code: json.code, message: json.message});
            }
        } catch (err) {
            console.error('A network error occurred while requesting data');
            return ServiceResponse.failure({code: API_ERROR.NETWORK_ERROR.code, message: API_ERROR.NETWORK_ERROR.message});
        }
    }

    get(path) {
        return this.request(path);
    }

    post(path, body) {
        return this.request(path, { method: 'POST', body: JSON.stringify(body) });
    }

    patch(path, body) {
        return this.request(path, { method: 'PATCH', body: JSON.stringify(body) });
    }

    delete(path) {
        return this.request(path, { method: 'DELETE' });
    }
}

export const api = new ApiService();