import {useCallback, useState} from 'react';
import { api } from '../services/ApiService';
import {isValidEmail, isValidPassword} from "../utils/validator";
import {API_ERROR} from "../constants/errors.js";
import {API_ENDPOINT} from "../constants/endpoints.js";

export function useAuthActions() {
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    const handleLogin = useCallback(async (email, password) => {
        setLoading(true);
        setApiError('');

        const res = await api.post(API_ENDPOINT.LOG_IN, { email, password });
        setLoading(false);

        if (!res.ok) {
            setApiError(res.error.message);
            return null;
        }

        return res.data;
    },[]);

    const handleSignup = useCallback(async (name, email, password) => {
        setLoading(true);
        setApiError('');

        const res = await api.post(API_ENDPOINT.SIGN_UP, { name, email, password });
        setLoading(false);

        if (!res.ok) {
            setApiError(res.error.message);
            return null;
        }

        return res.data;
    },[]);

    /**
     * Runs validation checks on provided fields and updates the state (Frontend validations).
     * @param {object} fields - Object containing fields to validate ({ name?, email, password }).
     * @returns {object} - Returns the error messages.
     */
    const validate = useCallback((fields) => {
        const errors = {};

        if (fields?.name && fields.name.length === 0) {
            errors.name = API_ERROR.MISSING_FIELDS.message;
        }

        if (fields?.email && !isValidEmail(fields.email)) {
            errors.email = API_ERROR.INVALID_EMAIL.message;
        }

        if (fields?.password && !isValidPassword(fields.password)) {
            errors.password = API_ERROR.INVALID_PASSWORD_STRENGTH.message;
        }

        return errors;
    }, []);

    return { loading, apiError, validate, handleLogin, handleSignup, clearError: () => setApiError('') };
}