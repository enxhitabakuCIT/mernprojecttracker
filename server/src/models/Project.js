import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        budget: { type: Number, required: true, min: 0 },
        currency: { type: String, uppercase: true, default: 'USD' },
        ownerEmail: { type: String, required: true },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);