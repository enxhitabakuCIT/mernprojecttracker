import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { config } from '../config.js';
import {ERROR_DETAILS} from "../constants/errors.js";

export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const normalizedName = name.trim();
        const userNormalizedEmail = normalizeEmail(email);
        if (!normalizedName || !userNormalizedEmail || !password) {
            const {code, message, status} = ERROR_DETAILS.MISSING_FIELDS;
            return res.status(status).json({ ok: false, code, message });
        }

        const existing = await User.findOne({ email: userNormalizedEmail });
        if (existing) {
            const {code, message, status} = ERROR_DETAILS.USER_EXISTS;
            return res.status(status).json({ ok: false, code, message });
        }

        if (password.length < 8) {
            const {code, message, status} = ERROR_DETAILS.INVALID_PASSWORD_STRENGTH;
            return res.status(status).json({ ok: false, code, message });
        }

        const hash = await bcrypt.hash(password, 12);
        const user = await User.create({ name: normalizedName, email: userNormalizedEmail, passwordHash: hash });

        const token = generateToken(user._id, normalizedName);
        return res.json({ ok: true, data: { token, user: { id: user._id, name: normalizedName, email } } });
    } catch (err) {
        console.error("User registration failed, email - ", req.body.email);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userNormalizedEmail = normalizeEmail(email);
        if (!email || !password) {
            const {code, message, status} = ERROR_DETAILS.MISSING_FIELDS;
            return res.status(status).json({ ok: false, code, message });
        }

        const user = await User.findOne({ email: userNormalizedEmail });
        if (!user) {
            const {code, message, status} = ERROR_DETAILS.INVALID_CREDENTIALS;
            return res.status(status).json({ ok: false, code, message });
        }

        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) {
            const {code, message, status} = ERROR_DETAILS.INVALID_CREDENTIALS;
            return res.status(status).json({ ok: false, code, message });
        }

        const token = generateToken(user._id, user.name);
        return res.json({ ok: true, data: { token, user: { id: user._id, name: user.name, email } } });
    } catch (err) {
        console.error("User authentication failed, email - ", req.body.email);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

const generateToken = (userId, userName) => {
    return jwt.sign({ id: userId, name: userName }, config.jwtSecret, { expiresIn: '7d' });
};

const normalizeEmail = (email) => {
    return email.toLowerCase().trim();
}