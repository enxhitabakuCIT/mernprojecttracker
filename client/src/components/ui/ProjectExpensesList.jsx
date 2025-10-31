import React from 'react';
import {ListGroup, Button} from 'react-bootstrap';

export default function ProjectExpensesList({ expenses, project, onDeleteExpense }) {

    const currency = project?.currency || '';
    return (
        <div>
            <h4>Expenses ({expenses.length})</h4>

            {expenses.length === 0 ? (
                <p>No expenses yet.</p>
            ) : (
                <ListGroup>
                    {expenses.map((expense) => (
                        <ListGroup.Item
                            key={expense._id}
                            className="d-flex justify-content-between align-items-center"
                        >
                            <div>
                                <div>
                                    <strong>{expense.title} • </strong>
                                    <span className="small">{expense.category}</span>
                                </div>
                                <small className="text-muted">
                                    {expense.amount} {currency} • {new Date(expense.createdAt).toLocaleDateString()}
                                </small>
                            </div>

                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => onDeleteExpense(expense._id)}
                            >
                                Delete
                            </Button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            )}
        </div>
    );
}