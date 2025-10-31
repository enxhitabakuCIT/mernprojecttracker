import React, {createContext, useContext, useState, useEffect, useCallback} from 'react';
import {api} from "../services/ApiService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Register callback in case of 401
        api.setLogoutCallback(logout);

        const token = localStorage.getItem('token');
        const storedUserJSON = localStorage.getItem('user');

        if (!token || !storedUserJSON) {
            setLoading(false);
            return;
        }

        try {
            const storedUser = JSON.parse(storedUserJSON);
            api.setToken(token);
            setUser(storedUser);
        } catch (error) {
            console.error("Corrupted data in localStorage. Logging out.");
            localStorage.clear();
            api.clearToken();
        } finally {
            setLoading(false);
        }
    }, []);

    const login = useCallback((userData, token) => {
        if (!userData || !token) {
            return;
        }

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        api.setToken(token);
        setUser(userData);
    },[]);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        api.clearToken();
        setUser(null);
    },[]);

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};