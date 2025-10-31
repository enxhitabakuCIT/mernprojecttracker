import dotenv from 'dotenv';
dotenv.config();

export const config = {
    port: process.env.PORT,
    mongoUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    openaiApiKey: process.env.OPENAI_API_KEY,
    resendApiKey: process.env.RESEND_API_KEY,
    resendFrom: process.env.RESEND_FROM_EMAIL,
    appUrl: process.env.APP_URL,
    environment: process.env.ENV,
    allowedOrigins: [process.env.APP_URL]
};