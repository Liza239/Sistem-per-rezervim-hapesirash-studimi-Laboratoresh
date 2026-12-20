import express from 'express';
import cors from 'cors';
import routes from './routes/index.routes.js';
import { logger } from './middleware/logger.js';
import { nukUGjet, trajtoGabimet } from './middleware/gabimet.js';

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? ['http://localhost:4200']}));
app.use(express.json());
app.use(logger);

app.get('/api/v1/health', (req, res) => {
    res.json({ status: 'ok'});
});
   
app.use("/api/v1", routes);

// Middleware për trajtimin e gabimeve
app.use(nukUGjet);
app.use(trajtoGabimet);

export default app;