import React, {useCallback, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Button,
    Card,
    Container,
    Form,
    Alert,
} from 'react-bootstrap';
import {useProjectDetails} from "../../hooks/useProjectDetails.js";
import ProjectExpensesList from "../../components/ui/ProjectExpensesList.jsx";
import ProjectSummaryCard from "../../components/ui/ProjectSummaryCard.jsx";
import {api} from "../../services/ApiService.js";
import {API_ENDPOINT} from "../../constants/endpoints.js";

const DEFAULT_NEW_EXPENSE_STATE = { title: '', amount: '' }
export default function Project() {
    const { id: projectId } = useParams();
    const navigate = useNavigate();

    const [newExpense, setNewExpense] = useState(DEFAULT_NEW_EXPENSE_STATE);
    const [submitting, setSubmitting] = useState(false);
    const [addExpenseError, setAddExpenseError] = useState('');

    const {
        project,
        expenses,
        totalExpenses,
        isOverBudget,
        loading,
        serverError,
        addExpense,
        deleteExpense,
    } = useProjectDetails(projectId);

    const handleAddExpense = useCallback(async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setAddExpenseError('');

        const { title, amount } = newExpense;

        if (!title?.trim() || !amount || parseFloat(amount) <= 0) {
            setAddExpenseError('Title and a positive amount are required.');
            setSubmitting(false);
            return;
        }

        await addExpense(title, amount);
        setSubmitting(false);
        setNewExpense(DEFAULT_NEW_EXPENSE_STATE);

        if (isOverBudget) {
            const res = await api.post(API_ENDPOINT.MAIL_OVER_BUDGET, {
                toEmail: project.ownerEmail,
                projectName: project.name,
                totalExpenses: totalExpenses,
                budget: project.budget,
                currency: project.currency,
            });
            if (!res.ok) {
                alert("WARNING: Email notification could not be sent!");
            }
        }
    },[project, totalExpenses, addExpense, newExpense, isOverBudget]);

    const handleDeleteExpense = useCallback( async (expenseId) => {
        if (!window.confirm('Are you sure you want to delete this expense?')) return;
        await deleteExpense(expenseId);
    },[deleteExpense]);

    if (loading) {
        return <div className="container mt-5">Loading...</div>;
    }

    if (!project) {
        return <Alert variant="warning" className="m-4">Project not found.</Alert>;
    }

    if (serverError){
        return <Alert variant="danger" className="m-4">Error: {serverError}</Alert>;
    }

    return (
        <Container className="py-4">
            <Button variant="secondary" size="sm" onClick={() => navigate(-1)} className="mb-4">
                ← Back to Projects
            </Button>

            <ProjectSummaryCard project={project} overBudget={isOverBudget} totalExpenses={totalExpenses} />

            <Card className="mb-4">
                <Card.Body>
                    <h4>Add Expense</h4>
                    {addExpenseError && <Alert variant="danger">{addExpenseError}</Alert>}
                    <Form onSubmit={handleAddExpense}>
                        <Form.Group className="mb-2">
                            <Form.Control
                                type="text"
                                placeholder="Expense title (e.g., Figma Pro)"
                                value={newExpense.title}
                                onChange={(e) => setNewExpense({ ...newExpense, title: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Control
                                type="number"
                                step="0.01"
                                placeholder="Amount"
                                value={newExpense.amount}
                                onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Button type="submit" variant="primary" size="sm" disabled={submitting}>
                            {submitting ? 'Adding...' : 'Add Expense'}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>

            <ProjectExpensesList project={project} expenses={expenses} onDeleteExpense={handleDeleteExpense} />
        </Container>
    );
}