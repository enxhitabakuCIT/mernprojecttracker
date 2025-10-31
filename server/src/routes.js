import express from 'express';
import { signup, login } from './controllers/authController.js';
import {
    createProject,
    searchProjects,
    getProjectById,
    deleteProject
} from './controllers/projectController.js';
import {
    addExpense,
    getExpenses,
    deleteExpense
} from './controllers/expenseController.js';
import { requireAuth } from './middleware/authMiddleware.js';
import {sendOverBudgetMail} from "./controllers/mailController.js";

const router = express.Router();

// ── Auth Routes ───────────────────────────────────────
router.post('/auth/signup', signup);
router.post('/auth/login', login);

// ── Project Routes ────────────────────────────────────
router.post('/projects', requireAuth, createProject);
router.post('/projects/search', requireAuth, searchProjects)
router.get('/projects/:id', requireAuth, getProjectById);

router.delete('/projects/:id', requireAuth, deleteProject);

// ── Expense Routes ────────────────────────────────────
router.post('/projects/:id/expenses', requireAuth, addExpense);
router.get('/projects/:id/expenses', requireAuth, getExpenses);
router.delete('/expenses/:id', requireAuth, deleteExpense);

// ── Mail Routes ────────────────────────────────────
router.post('/projects/notification', requireAuth, sendOverBudgetMail);

export default router;