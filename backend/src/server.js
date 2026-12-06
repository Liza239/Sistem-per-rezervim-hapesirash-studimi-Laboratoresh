import mongoose from 'mongoose';
import app from '../app.js';

const PORT = 3000;

await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to MongoDB');

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});