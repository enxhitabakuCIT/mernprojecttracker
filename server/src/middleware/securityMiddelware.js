import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import xss from 'xss-clean';
import hpp from 'hpp';
import cors from "cors";
import {config} from "../config.js";

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    message: { ok: false, message: 'Too many authentication attempts. Please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
});


export const generalSecurityMiddleware = (app) => {
    app.use(cors(corsOptions()));

    app.use(helmet());

    app.use(mongoSanitize());

    app.use(xss());

    app.use(hpp({
        whitelist: []
    }));
};

const corsOptions = () => {
    const isProduction = config.environment === 'production';
    if (!isProduction) {
        return {
            origin: true,
            credentials: true,
        };
    }

    return {
        origin: (origin, callback) => {
            if (!origin || config.allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            callback(new Error(`CORS policy restricts access from origin: ${origin}`), false);
        },
        credentials: false,
    };
};