import { Expense } from '../models/Expense.js';
import { Project } from '../models/Project.js';
import { suggestCategory } from '../services/openaiService.js';
import {ERROR_DETAILS} from "../constants/errors.js";

export const addExpense = async (req, res) => {
    try {
        const { id: projectId } = req.params;
        const { title, amount } = req.body;

        const normalizedTitle = title.trim();
        const numericAmount = Number(amount);
        if (!normalizedTitle || !amount || numericAmount <= 0) {
            const {code, message, status} = ERROR_DETAILS.TITLE_BUDGET_REQUIRED;
            return res.status(status).json({ ok: false, message, code });
        }

        const project = await Project.findOne({
            _id: projectId,
            createdBy: req.user.id
        });
        if (!project) {
            const {code, message, status} = ERROR_DETAILS.PROJECT_NOT_FOUND;
            return res.status(status).json({ ok: false, message, code });
        }

        const category = await suggestCategory(title);
        const createdExpense = await Expense.create({ projectId, title: normalizedTitle, amount, category });

        return res.json({ ok: true, data: createdExpense });
    } catch (err) {
        console.error("Failed to add an expenses to the project with id", req.params.id);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

export const getExpenses = async (req, res) => {
    try {
        const { id: projectId } = req.params;

        const project = await Project.findOne({
            _id: projectId,
            createdBy: req.user.id
        });
        if (!project) {
            const {code, message, status} = ERROR_DETAILS.PROJECT_NOT_FOUND;
            return res.status(status).json({ ok: false, message, code });
        }

        const expenses = await Expense.find({ projectId }).sort({ category: -1 });
        return res.json({ ok: true, data: expenses });
    } catch (err) {
        console.error("Failed to retrieve expenses from the project with id", req.params.id);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

export const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if (!expense) {
            const {code, message, status} = ERROR_DETAILS.EXPENSE_NOT_FOUND;
            return res.status(status).json({ ok: false, message, code });
        }

        const project = await Project.findOne({
            _id: expense.projectId,
            createdBy: req.user.id
        });
        if (!project) {
            const {code, message, status} = ERROR_DETAILS.FORBIDDEN;
            return res.status(status).json({ ok: false, message, code });
        }
        const amount = expense.amount; // We need to return it in order to use it after deletion in the frontend
        await expense.deleteOne();
        return res.json({ ok: true, data: { amount } });
    } catch (err) {
        console.error("Failed to delete expenses from the project with id", req.params.id);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};