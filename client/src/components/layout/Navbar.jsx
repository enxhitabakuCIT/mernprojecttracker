import React, {useCallback} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';
import {useAuth} from "../../contexts/AuthContext";
import {APP_ROUTE} from "../../constants/routes.js";

export default function Navbar() {
    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const handleLogout = useCallback(() => {
        logout();
        navigate(APP_ROUTE.LOG_IN);
    }, [logout, navigate]);

    const isAuthenticated = !!user?.id;
    return (
        <BootstrapNavbar bg="light" expand="md" className="mb-4 shadow-sm">
            <Container>
                <BootstrapNavbar.Brand as={Link} to={APP_ROUTE.PROJECTS}>
                    Project Tracker
                </BootstrapNavbar.Brand>

                <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BootstrapNavbar.Collapse id="basic-navbar-nav">
                    {isAuthenticated && (
                        <Nav className="me-auto">
                            <Nav.Link as={Link} to={APP_ROUTE.PROJECTS}>
                                All Projects
                            </Nav.Link>
                            <Nav.Link as={Link} to={APP_ROUTE.NEW_PROJECT}>
                                Create Project
                            </Nav.Link>
                        </Nav>
                    )}
                    <div className="flex-grow-1"></div>
                    <Nav>
                        {isAuthenticated && (
                            <span className="navbar-text me-3">
                                Hello, <strong>{user.name}</strong>
                            </span>
                        )}

                        {isAuthenticated && (
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={handleLogout}
                            >
                                Log out
                            </Button>
                        )}
                    </Nav>
                </BootstrapNavbar.Collapse>
            </Container>
        </BootstrapNavbar>
    );
}