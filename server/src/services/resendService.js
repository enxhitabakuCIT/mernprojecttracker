import { Resend } from 'resend';
import { config } from '../config.js';

const resend = new Resend(config.resendApiKey);

/**
 * @function sendBudgetAlert
 * @description Sends an email when a project's total expenses exceed its budget.
 * @param {string} toEmail - Recipient email address
 * @param {string} projectName - Name of the project
 * @param {number} totalExpenses - Current total expenses
 * @param {number} budget - Project budget
 * @param {string} [currency='USD'] - Currency code (optional)
 */
export const sendBudgetAlert = async (toEmail, projectName, totalExpenses, budget, currency = 'USD') => {
    try {
        if (!toEmail || !projectName || totalExpenses == null || budget == null) {
            console.warn('Mail could not be sent due to missing information.');
            return false;
        }

        const overAmount = totalExpenses - budget;
        const formattedTotal = formatCurrency(totalExpenses, currency);
        const formattedBudget = formatCurrency(budget, currency);
        const formattedOver = formatCurrency(overAmount, currency);

        const htmlContent = `
      <h2>Budget Alert: ${projectName}</h2>
      <p>Your project has exceeded its budget.</p>
      <p>
        <strong>Total Expenses:</strong> ${formattedTotal}<br/>
        <strong>Budget:</strong> ${formattedBudget}<br/>
        <strong>Over by:</strong> ${formattedOver}
      </p>
      <p><a href="${config.appUrl}">View project</a></p>
    `;

        const textContent = `
      Budget Alert: ${projectName}

      Your project has exceeded its budget.
      Total Expenses: ${formattedTotal}
      Budget: ${formattedBudget}
      Over by: ${formattedOver}

      View project: ${config.appUrl}
    `;

        await resend.emails.send({
            from: config.resendFrom,
            to: toEmail,
            subject: `Budget Alert: ${projectName} Over Budget!`,
            html: htmlContent,
            text: textContent
        });

        console.log(`Budget alert email sent to ${toEmail} for project "${projectName}"`);
        return true;
    } catch (err) {
        console.error('Failed to send budget alert email:', {
            to: toEmail,
            project: projectName,
        });
        return false;
    }
};

const formatCurrency = (amount, currency = 'USD') => {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency.toUpperCase(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return formatter.format(amount);
};