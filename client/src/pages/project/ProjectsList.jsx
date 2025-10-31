import React, {useState, useEffect, useCallback} from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Container, Alert } from 'react-bootstrap';
import {api} from "../../services/ApiService";
import {APP_ROUTE} from "../../constants/routes.js";
import {API_ENDPOINT} from "../../constants/endpoints.js";

export default function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchProjects = async () => {
        setLoading(true);
        setError('');

        const res = await api.post(API_ENDPOINT.SEARCH_PROJECT, {});
        if (!res.ok) {
            setError(res.error.message);
            setLoading(false);
            return;
        }

        setProjects(res.data);
        setLoading(false);
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleCreate = useCallback(() => navigate(APP_ROUTE.NEW_PROJECT),[navigate]);
    const handleView = useCallback((id) => navigate(APP_ROUTE.PROJECT(id)),[navigate]);

    if (loading) {
        return <div className="container mt-5">Loading...</div>;
    }

    return (
        <Container className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Projects</h2>
                <Button variant="success" onClick={handleCreate}>
                    + New Project
                </Button>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            {projects.length === 0 ? (
                <p>No projects found.</p>
            ) : (
                <div className="row">
                    {projects.map((project) => (
                        <div className="col-md-6 col-lg-4 mb-4" key={project._id}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>{project.name}</Card.Title>
                                    <Card.Text>
                                        Budget: {project.budget} {project.currency}<br />
                                        Owner: {project.ownerEmail}
                                    </Card.Text>
                                    <Button variant="primary" size="sm" onClick={() => handleView(project._id)}>
                                        View Details
                                    </Button>
                                </Card.Body>
                            </Card>
                        </div>
                    ))}
                </div>
            )}
        </Container>
    );
}