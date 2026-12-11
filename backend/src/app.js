import express from 'express';
import cors from 'cors';
import userRouter from './routes/user.routes.js';
import roomRouter from './routes/room.routes.js';
import bookingRouter from './routes/booking.routes.js';
import laboratoretRouter from './routes/room.routes.js';
import { logger } from './middleware/logger.js';
import { nukUGjet, trajtoGabimet } from './middleware/gabimet.js';

const app = express();

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());
app.use(logger);

app.get('/api/v1/health', (req, res) => { res.json({ status: 'ok' }); });
app.use('/api/v1/laboratoret', laboratoretRouter);    // Rruga për laboratorët

app.use('/api/v1/user', userRouter);
app.use('/api/v1/room', roomRouter);
app.use('/api/v1/booking', bookingRouter);

// Middleware për trajtimin e gabimeve
app.use(nukUGjet);
app.use(trajtoGabimet);

export default app;