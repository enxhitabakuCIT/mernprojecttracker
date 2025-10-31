import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
    {
        projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
        title: { type: String, required: true, trim: true },
        amount: { type: Number, required: true, min: 0 },
        category: { type: String, default: 'Uncategorized' },
    },
    { timestamps: true }
);

export const Expense = mongoose.model('Expense', expenseSchema);