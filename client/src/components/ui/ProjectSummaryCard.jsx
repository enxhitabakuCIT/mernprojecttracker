import React from 'react';
import { Card, Badge, Alert } from 'react-bootstrap';


export default function ProjectSummaryCard({ project, overBudget, totalExpenses }) {
    if (!project) {
        return null;
    }

    return (
        <Card className="mb-4">
            <Card.Body>
                <div className="d-flex justify-content-between align-items-start">
                    <div>
                        <h2>{project.name}</h2>
                        <p className="text-muted">Owner: {project.ownerEmail}</p>
                    </div>

                    {overBudget && (
                        <Badge bg="danger" pill>
                            Over Budget
                        </Badge>
                    )}
                </div>

                <div className="mt-3">
                    <p>
                        <strong>Budget:</strong> {project.budget} {project.currency}
                    </p>
                    <p>
                        <strong>Total Expenses:</strong> {totalExpenses} {project.currency}
                    </p>

                    {overBudget && (
                        <Alert variant="warning" className="mt-2 p-2">
                            This project has exceeded its budget!
                        </Alert>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}