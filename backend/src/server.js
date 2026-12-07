import mongoose from 'mongoose';
import app from '../app.js';

const PORT = 3000;

await connectToDatabase();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});