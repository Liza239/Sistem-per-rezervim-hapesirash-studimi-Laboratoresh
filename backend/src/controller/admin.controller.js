import * as bookingService from '../service/booking.service.js';
import * as dashboardService from '../service/dashboard.service.js';

// GET /api/v1/admin/kerkesat: rezervimet ne pritje (per "Aprovo / Refuzo")
export async function kerkesatNePritje(req, res) {
  res.json(await bookingService.findAll({ statusi: 'ne_pritje' }));
}

// GET /api/v1/admin/panel: statistikat per panelin e adminit
export async function panel(req, res) {
  res.json(await dashboardService.admin());
}