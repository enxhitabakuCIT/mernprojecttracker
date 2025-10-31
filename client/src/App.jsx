import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Login from "./pages/auth/Login.jsx";
import Signup from "./pages/auth/Signup.jsx";
import CreateProject from "./pages/project/CreateProject.jsx";
import ProtectedRoute from "./components/ui/ProtectedRoute.jsx";
import ProjectList from "./pages/project/ProjectsList.jsx";

import { APP_ROUTE } from "./constants/routes.js";
import Project from "./pages/project/Project.jsx";

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <div className="d-flex flex-column min-vh-100">
                    <Navbar />
                    <main className="flex-grow-1">
                        <Routes>
                            <Route path={APP_ROUTE.LOG_IN} element={<Login />} />
                            <Route path={APP_ROUTE.SIGN_UP} element={<Signup />} />
                            <Route
                                path={APP_ROUTE.PROJECTS}
                                element={
                                    <ProtectedRoute>
                                        <ProjectList />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path={`${APP_ROUTE.PROJECTS}/:id`}
                                element={
                                    <ProtectedRoute>
                                        <Project />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path={APP_ROUTE.NEW_PROJECT}
                                element={
                                    <ProtectedRoute>
                                        <CreateProject />
                                    </ProtectedRoute>
                                }
                            />
                            <Route path="/" element={<Navigate to={APP_ROUTE.PROJECTS} replace />} />
                            <Route path="*" element={<Navigate to={APP_ROUTE.LOG_IN} replace />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </BrowserRouter>
        </AuthProvider>
    );
}