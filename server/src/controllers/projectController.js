import { Project } from '../models/Project.js';
import { Expense } from '../models/Expense.js';
import {ERROR_DETAILS} from "../constants/errors.js";
import {isValidCurrency, isValidEmail} from "../utils/validators.js";

export const createProject = async (req, res) => {
    try {
        const { name, budget, currency, ownerEmail } = req.body;
        const normalizedName = name.trim();
        const normalizedOwnerEmail = ownerEmail.toLowerCase().trim();
        const normalizedCurrency = currency.trim();

        if (!budget || !normalizedName || !normalizedOwnerEmail || !normalizedCurrency) {
            const {code, message, status} = ERROR_DETAILS.MISSING_FIELDS;
            return res.status(status).json({ ok: false, code, message });
        }

        if (!isValidEmail(normalizedOwnerEmail)) {
            const {code, message, status} = ERROR_DETAILS.INVALID_EMAIL;
            return res.status(status).json({ ok: false, code, message });
        }

        if (!isValidCurrency(normalizedCurrency)) {
            const {code, message, status} = ERROR_DETAILS.INVALID_CURRENCY;
            return res.status(status).json({ ok: false, code, message });
        }

        const project = await Project.create({ name: normalizedName, budget, currency: normalizedCurrency, ownerEmail: normalizedOwnerEmail, createdBy: req.user.id });
        return res.json({ ok: true, data: project });
    } catch (err) {
        console.error("Project creation failed");
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

export const searchProjects = async (req, res) => {
    try {
        const query = { createdBy: req.user.id };
        const projects = await Project.find(query)
            .populate('createdBy', 'name email')
            .select('-__v');

        return res.json({ ok: true, data: projects });
    } catch (err) {
        console.error("Project search failed");
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const project =  await Project.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });
        if (!project) {
            const {code, message, status} = ERROR_DETAILS.PROJECT_NOT_FOUND;
            return res.status(status).json({ ok: false, message, code });
        }

        return res.json({ ok: true, data: project });
    } catch (err) {
        console.error("Failed to retrieve project, id - ", req.params.id);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.id, createdBy: req.user.id });
        if (!project) {
            const {code, message, status} = ERROR_DETAILS.PROJECT_NOT_FOUND;
            return res.status(status).json({ ok: false, message, code });
        }

        await Expense.deleteMany({ projectId: project._id });
        await project.deleteOne();
        return res.json({ ok: true, data: true });
    } catch (err) {
        console.error("Failed to delete project, id - ", req.params.id);
        const {code, message, status} = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};