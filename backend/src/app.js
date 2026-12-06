import express from 'express';
import laboratoretRouter from './routes/laboratoret.js';
import { logger } from './middleware/logger.js';
import { nukUGjet, trajtoGabimet } from './middleware/gabimet.js';

const app = express();

app.use(express.json());
app.use(logger);

app.get('/api/v1/health', (req, res) => { res.json({ status: 'ok' }); });
app.use('/api/v1/laboratoret', laboratoretRouter);    // Rruga për laboratorët

// Middleware për trajtimin e gabimeve
app.use(nukUGjet);
app.use(trajtoGabimet);

export default app;