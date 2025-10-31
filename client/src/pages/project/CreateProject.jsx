import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Container, Alert } from 'react-bootstrap';
import { useProjectCreateActions } from '../../hooks/useProjectCreateActions';
import {SUPPORTED_CURRENCIES} from "../../constants/project";
import {APP_ROUTE} from "../../constants/routes.js";
import {useAuth} from "../../contexts/AuthContext.jsx";

export default function CreateProject() {
    const {user} = useAuth();
    const [fields, setFields] = useState({
        name: '',
        budget: '',
        currency: 'USD',
        ownerEmail: user.email,
    });

    const navigate = useNavigate();

    const { loading, apiError, validate, createProject } = useProjectCreateActions();
    const [validationErrors, setValidationErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFields(prev => ({ ...prev, [name]: value }));

        if (validationErrors[name]) {
            setValidationErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const errors = validate(fields);
        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            return;
        }

        const result = await createProject(fields);
        if (result) {
            navigate(APP_ROUTE.PROJECTS);
        }
    };

    return (
        <Container className="py-4">
            <Card>
                <Card.Body>
                    <h2 className="mb-4">Create New Project</h2>
                    {apiError && <Alert variant="danger">{apiError}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Project Name *</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={fields.name}
                                onChange={handleChange}
                                isInvalid={!!validationErrors.name}
                                required
                            />
                            <Form.Control.Feedback type="invalid">{validationErrors.name}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Budget *</Form.Label>
                            <Form.Control
                                type="number"
                                name="budget"
                                step="0.01"
                                min="0.01"
                                value={fields.budget}
                                onChange={handleChange}
                                isInvalid={!!validationErrors.budget}
                                required
                            />
                            <Form.Control.Feedback type="invalid">{validationErrors.budget}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Currency</Form.Label>
                            <Form.Select
                                name="currency"
                                value={fields.currency}
                                onChange={handleChange}
                                isInvalid={!!validationErrors.currency}
                            >
                                {SUPPORTED_CURRENCIES.map((code) => (
                                    <option key={code} value={code}>{code}</option>
                                ))}
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">{validationErrors.currency}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Owner Email *</Form.Label>
                            <Form.Control
                                type="email"
                                name="ownerEmail"
                                value={user.email}
                                disabled={true}
                                isInvalid={!!validationErrors.ownerEmail}
                                required
                            />
                            <Form.Control.Feedback type="invalid">{validationErrors.ownerEmail}</Form.Control.Feedback>
                        </Form.Group>

                        <div className="d-flex gap-2">
                            <Button type="submit" variant="primary" disabled={loading}>
                                {loading ? 'Creating...' : 'Create Project'}
                            </Button>
                            <Button variant="secondary" onClick={() => navigate(APP_ROUTE.PROJECTS)} disabled={loading}>
                                Cancel
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}