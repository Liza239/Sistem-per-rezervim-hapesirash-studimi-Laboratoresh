import * as bookingService from '../service/booking.service.js';
import * as dashboardService from '../service/dashboard.service.js';

export async function kerkesatNePritje(req, res) {
  res.json(await bookingService.findAll({ statusi: 'ne_pritje' }));
}

export async function panel(req, res) {
  res.json(await dashboardService.admin());
}