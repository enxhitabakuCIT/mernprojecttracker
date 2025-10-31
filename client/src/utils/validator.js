import {SUPPORTED_CURRENCIES} from "../constants/project";

export const isValidEmail = (email) => {
    if (!email) {
        return false;
    }
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPassword = (password) => {
    if (!password) {
        return false;
    }
    return password.length >= 8;
}

export const isValidCurrency = (code) => SUPPORTED_CURRENCIES.includes(code.toUpperCase());
