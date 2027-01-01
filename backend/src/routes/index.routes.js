import { Router } from 'express';
import authRoutes from './auth.routes.js';
import adminRoutes from './admin.routes.js';
import userRoutes from './user.routes.js';
import roomRoutes from './room.routes.js';
import bookingRoutes from './booking.routes.js';
import dashboardRoutes from './dashboard.routes.js';
import calendariRoutes from './calendar.routes.js';

const r = Router();

r.use('/auth', authRoutes);
r.use('/admin', adminRoutes);
r.use('/users', userRoutes);
r.use('/rooms', roomRoutes);
r.use('/bookings', bookingRoutes);
r.use('/dashboard', dashboardRoutes);
r.use('/calendar', calendariRoutes);

export default r;