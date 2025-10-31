export const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidCurrency = (code) => ['ALL','USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF'].includes(code.toUpperCase());
