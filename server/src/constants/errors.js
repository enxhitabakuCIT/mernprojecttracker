export const ERROR_DETAILS = {
    // Auth Errors
    INVALID_PASSWORD_STRENGTH: { code: 'INVALID_PASSWORD_STRENGTH', status: 400, message: 'Password must be at least 8 characters' },
    INVALID_CREDENTIALS: { code: 'INVALID_CREDENTIALS', status: 401, message: 'Username or password incorrect.' },
    USER_EXISTS: { code: 'USER_EXISTS', status: 409, message: 'A user with this email already exists.' },


    // Domain Errors
    MISSING_FIELDS: { code: 'MISSING_FIELDS', status: 400, message: 'Required data is missing.' },
    INVALID_EMAIL: { code: 'INVALID_EMAIL', status: 400, message: 'Email is not valid.' },
    INVALID_CURRENCY: { code: 'INVALID_CURRENCY', status: 400, message: 'Currency is not valid.' },
    TITLE_BUDGET_REQUIRED: { code: 'TITLE_BUDGET_REQUIRED', status: 400, message: 'Title and a positive amount are required' },
    PROJECT_NAME_REQUIRED: { code: 'PROJECT_NAME_REQUIRED', status: 400, message: 'The project name is a required attribute.' },
    PROJECT_NOT_FOUND: { code: 'PROJECT_NOT_FOUND', status: 404, message: 'The requested project could not be found.' },
    EXPENSE_NOT_FOUND: { code: 'EXPENSE_NOT_FOUND', status: 404, message: 'The requested expense could not be found.' },
    EMAIL_SEND_FAILURE: {code: 'EMAIL_SEND_FAILURE', status: 400, message: 'Email failed to send.' },

    // General Errors
    UNAUTHORIZED: { code: 'UNAUTHORIZED', status: 401, message: 'Access denied. Please log in.' },
    FORBIDDEN: { code: 'FORBIDDEN', status: 403, message: 'Access denied. Insufficient permissions.' },
    SERVER_ERROR: { code: 'SERVER_ERROR', status: 500, message: 'An unexpected server error occurred.' }
};