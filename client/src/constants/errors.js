export const API_ERROR = {
    USER_EXISTS: { code: 'USER_EXISTS', message: 'A user with this email already exists.' },
    MISSING_FIELDS: { code: 'MISSING_FIELDS', message: 'Please fill in all fields.' },
    INVALID_EMAIL: { code: 'INVALID_EMAIL', message: 'Email is not valid.' },
    INVALID_CURRENCY: { code: 'INVALID_CURRENCY', status: 400, message: 'Selected currency is not supported.' },
    INVALID_BUDGET: { code: 'INVALID_BUDGET', message: 'Budget must be a positive number.' },
    INVALID_PASSWORD_STRENGTH: { code: 'INVALID_PASSWORD_STRENGTH', message: 'Password must be at least 8 characters' },
    EXPENSE_NOT_FOUND: {code: "EXPENSE_NOT_FOUND", message: "Expense could not be found & deleted."},
    NETWORK_ERROR:  {code: "NETWORK_ERROR", message: "A network error occurred."},
    UNAUTHORIZED: { code: 'UNAUTHORIZED', status: 401, message: 'Access denied. Please log in.' },

}