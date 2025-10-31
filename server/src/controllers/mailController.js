import {ERROR_DETAILS} from "../constants/errors.js";
import {sendBudgetAlert} from "../services/resendService.js";

export const sendOverBudgetMail = async (req, res) => {
    const { toEmail, projectName, totalExpenses, budget, currency } = req.body;

    if (!toEmail || !projectName || !totalExpenses || !budget) {
        const { code, message, status } = ERROR_DETAILS.MISSING_FIELDS;
        return res.status(status).json({ ok: false, message, code });
    }

    try {
        const mailSent = await sendBudgetAlert(toEmail, projectName, totalExpenses, budget, currency);
        if (!mailSent) {
            const { code, message, status } = ERROR_DETAILS.EMAIL_SEND_FAILURE;
            return res.status(status).json({ ok: false, message, code });
        }

        return res.json({ ok: true, data: true });
    } catch (err) {
        console.error('Server error during email send.');
        const { code, message, status } = ERROR_DETAILS.SERVER_ERROR;
        return res.status(status).json({ ok: false, message, code });
    }
};