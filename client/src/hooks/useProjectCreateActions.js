import { useState, useCallback } from 'react';
import { api } from '../services/ApiService';
import {isValidCurrency, isValidEmail} from "../utils/validator";
import {APP_ROUTE} from "../constants/routes.js";
import {API_ERROR} from "../constants/errors.js";

export const useProjectCreateActions = () => {
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState(null);

    const createProject = useCallback(async (fields) => {
        setLoading(true);
        setApiError(null);
        const payload = {
            name: fields.name.trim(),
            budget: parseFloat(fields.budget),
            currency: fields.currency,
            ownerEmail: fields.ownerEmail.trim().toLowerCase(),
        };

        const res = await api.post(APP_ROUTE.PROJECTS, payload);
        setLoading(false);

        if (!res.ok) {
            setApiError(res.error.message);
            return null;
        }

        return res.data;
    }, []);

    /**
     * Runs client-side validation checks on provided project fields.
     * * @param {object} fields - The raw form fields: { name, ownerEmail, budget, currency }.
     *  @returns {object} - Returns an object of field-specific error messages, or an empty object if valid.
     */
    const validate = useCallback((fields) => {
        const errors = {};

        if (!fields?.name || fields.name.length === 0) {
            errors.name = API_ERROR.MISSING_FIELDS.message;
        }

        if (fields?.ownerEmail && !isValidEmail(fields.ownerEmail)) {
            errors.ownerEmail = API_ERROR.INVALID_EMAIL.message;
        }

        if (fields?.budget) {
            const numericBudget = parseFloat(fields?.budget);
            if (isNaN(numericBudget) || numericBudget <= 0) {
                errors.budget = API_ERROR.INVALID_BUDGET.message;
            }
        }

        if (fields?.currency && !isValidCurrency(fields?.currency)) {
            errors.currency = API_ERROR.INVALID_CURRENCY.message;
        }

        return errors;
    }, []);

    return {
        loading,
        apiError,
        validate,
        createProject,
    };
};