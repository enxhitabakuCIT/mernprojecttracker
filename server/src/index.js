import express from 'express';
import mongoose from 'mongoose';
import crypto from 'crypto';
import { config } from './config.js';
import router from './routes.js';
import {authLimiter, generalSecurityMiddleware} from "./middleware/securityMiddelware.js";

if (!config.mongoUri) {
    console.error('FATAL: MONGO_URI is not defined in environment variables.');
    process.exit(1);
}

if (!config.appUrl) {
    console.warn('WARNING: APP_URL not set. CORS will allow requests from any origin in development.');
}

const app = express();

// ── Middleware ────────────────────────────────────────
generalSecurityMiddleware(app);

app.use('/api/auth', authLimiter);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
    req.id = crypto.randomBytes(16).toString('hex');
    console.log(`[REQ START - ${req.id}] ${new Date().toISOString()} | ${req.method} ${req.url}`);
    res.on('finish', () => {
        console.log(`[REQ END - ${req.id}] ${new Date().toISOString()} | Status: ${res.statusCode}`);
    });
    next();
});

// ── Routes ────────────────────────────────────────────
app.use('/api', router);

// Health check
app.get('/', (req, res) => {
    return res.json({ ok: true, message: 'Project Tracker API running', timestamp: new Date().toISOString() });
});

// Global error handler
app.use((err, req, res, next) => {
    return res.status(500).json({ ok: false, message: 'Internal server error' });
});

// ── DEV START SERVER ────────────────────────────────────────────
const startServer = async () => {
    try {
        await mongoose.connect(config.mongoUri);
        console.log('Connected to the database');

        const server = app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });

        const gracefulShutdown = () => {
            console.log('Shutting down ...');
            server.close(() => {
                mongoose.connection.close(() => {
                    console.log('Database connection closed');
                    process.exit(0);
                });
            });
        };

        process.on('SIGINT', gracefulShutdown);
        process.on('SIGTERM', gracefulShutdown);
    } catch (err) {
        console.error('Failed to start server:', err.message);
        process.exit(1);
    }
};

startServer();