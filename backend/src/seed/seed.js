import mongoose from 'mongoose';
import { connectToDatabase } from './config/db.js';
import { Laborator } from './models/Labororator.js';
import { Rezervimi } from './models/Rezervimi.js';

await connectToDatabase();

await Rezervimi.deleteMany({});
await Laborator.deleteMany({});

// Funksioni për të krijuar laboratorët


const neser = new Date(); neser.setDate(neser.getDate() + 1);
const mbarimiRezervimit = new Date(); mbarimiRezervimit.setHours(17, 0, 0); // 5 PM

await Rezervimi.create({
});