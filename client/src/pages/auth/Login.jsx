import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Container, Alert } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext.jsx';
import {useAuthActions} from "../../hooks/useAuthActions";
import {APP_ROUTE} from "../../constants/routes.js";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [validationError, setValidationError] = useState({name: '', email: '', password: ''});

    const { loading, apiError, validate, handleLogin, clearError } = useAuthActions();
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        clearError();

        const normalizedEmail = email.toLowerCase().trim();
        const errors = validate({email: normalizedEmail, password});
        if (Object.keys(errors).length > 0) {
            setValidationError(errors);
            return;
        }

        const result = await handleLogin(email, password);
        if (result) {
            login(result.user, result.token);
            navigate(APP_ROUTE.PROJECTS);
        }
    };

    return (
        <Container className="d-flex align-items-center justify-content-center min-vh-100">
            <Card style={{ width: '100%', maxWidth: '400px' }}>
                <Card.Body>
                    <h2 className="text-center mb-4">Log In</h2>

                    {apiError && <Alert variant="danger">{apiError}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                value={email}
                                isInvalid={!!validationError.email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <Form.Control.Feedback type="invalid">{validationError.email}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                value={password}
                                isInvalid={!!validationError.password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <Form.Control.Feedback type="invalid">{validationError.password}</Form.Control.Feedback>
                        </Form.Group>

                        <Button type="submit" className="w-100" disabled={loading}>
                            {loading ? 'Logging in...' : 'Log In'}
                        </Button>
                    </Form>

                    <div className="text-center mt-3">
                        <small>
                            Don't have an account?{' '}
                            <a href={APP_ROUTE.SIGN_UP}>Sign up</a>
                        </small>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
}