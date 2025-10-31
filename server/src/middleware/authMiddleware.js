import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';
import { config } from '../config.js';
import { User } from '../models/User.js';
import {ERROR_DETAILS} from "../constants/errors.js";

export const requireAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const {code, message, status} = ERROR_DETAILS.UNAUTHORIZED;
            return res.status(status).json({ ok: false, message, code });
        }

        const token = authHeader.split(' ')[1];

        let decoded;
        try {
            decoded = jwt.verify(token, config.jwtSecret);
        } catch (verifyErr) {
            console.warn('JWT verification failed:', verifyErr.message);
            const {code, message, status} = ERROR_DETAILS.UNAUTHORIZED;
            return res.status(status).json({ ok: false, message, code });
        }

        if (!Types.ObjectId.isValid(decoded.id)) {
            console.warn('Invalid user ID in token.');
            const {code, message, status} = ERROR_DETAILS.UNAUTHORIZED;
            return res.status(status).json({ ok: false, message, code });
        }

        const user = await User.findById(decoded.id).select('-passwordHash');
        if (!user) {
            console.warn('User not found for retrieved ID.');
            const {code, message, status} = ERROR_DETAILS.UNAUTHORIZED;
            return res.status(status).json({ ok: false, message, code });
        }

        req.user = {
            id: user._id,
            name: user.name,
            email: user.email
        };

        next();
    } catch (err) {
        console.error('Auth middleware error!');
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};