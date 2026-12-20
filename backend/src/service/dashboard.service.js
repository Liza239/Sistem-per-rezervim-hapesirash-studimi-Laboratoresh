import { rooms, bookings, users } from '../data/store.js';
import * as bookingService from './booking.service.js';

export async function stats() {
  return {
    hapesira: rooms.length,
    rezervime: bookings.length,
    nePritje: bookings.filter((b) => b.statusi === 'ne_pritje').length,
    perdorues: users.length,
  };
}

// ballina: admini sheh rezervimet e fundit të të gjithëve, përdoruesi vetëm të vetat
export async function home(user) {
  return {
    stats: await stats(),
    hapesirat: [...rooms].sort((a, b) => a.id - b.id).slice(0, 4),
    rezervimetEFundit: await bookingService.findAll({
      userId: user?.roli === 'admin' ? undefined : user?.id,
      limit: 3,
      rendit: 'DESC',
    }),
  };
}

// paneli i adminit
export async function admin() {
  return {
    stats: await stats(),
    kerkesatNePritje: await bookingService.findAll({ statusi: 'ne_pritje' }),
    hapesirat: [...rooms].sort((a, b) => a.id - b.id),
  };
}