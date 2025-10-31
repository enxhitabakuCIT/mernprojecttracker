import React from 'react';
import { Alert } from 'react-bootstrap';

export default function ErrorAlert({ errorMessage, onClose }) {
    return (
        <Alert variant="danger" onClose={onClose} dismissible>
            {errorMessage}
        </Alert>
    );
}