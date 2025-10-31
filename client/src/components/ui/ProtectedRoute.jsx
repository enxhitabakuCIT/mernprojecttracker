import React from 'react';
import { Navigate } from 'react-router-dom';
import {useAuth} from "../../contexts/AuthContext";
import {APP_ROUTE} from "../../constants/routes.js";

export default function ProtectedRoute({children}) {
    const { user, loading } = useAuth();
    if (loading) {
        return <div className="container mt-5">Loading...</div>;
    }
    if (!user) {
        return <Navigate to={APP_ROUTE.LOG_IN} replace />;
    }
    return children;
}