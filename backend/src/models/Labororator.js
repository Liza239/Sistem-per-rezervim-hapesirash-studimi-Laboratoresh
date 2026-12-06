import mongoose from 'mongoose';

const LaboratorSchema = new mongoose.Schema({
    emri: { type: String, required: true, trim: true },
    kapaciteti: { type: Number, required: true, min: 1 },
    pajisjet: [String]
}, { timestamps: true });

export const Laborator = mongoose.model('Laborator', LaboratorSchema);