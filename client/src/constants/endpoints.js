export const API_ENDPOINT = {
    LOG_IN: '/auth/login',
    SIGN_UP: '/auth/signup',
    SEARCH_PROJECT: '/projects/search',
    GET_PROJECT: (id) => `/projects/${id}`,
    PROJECT_EXPENSES: (id) => `/projects/${id}/expenses`,
    DELETE_EXPENSES: (id) => `/expenses/${id}`,
    MAIL_OVER_BUDGET: '/projects/notification/'
}