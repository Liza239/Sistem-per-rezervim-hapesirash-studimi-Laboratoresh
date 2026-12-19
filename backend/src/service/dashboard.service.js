import { Room, Booking, User } from "../model/index.model.js";
import * as bookingService from './booking.service.js';

export async function stats() {
    const [hapesira, rezervime, nePritje, perdorues] = await Promise.all ([
        Room.count(),
        Booking.count(),
        Booking.count({ where: { statusi: 'ne-pritje'}}),
        User.count(),
    ]);
    return { hapesira, rezervime, nePritje, perdorues};
}

// ballina: admini sheh rezervimet e fundit te te gjitheve, perdoruesi vetem te vetat
export async function home(user) {
    return {
        stats: await stats(),
        hapesirat: await Room.findAll({ limit: 4, order: [['id', 'ASC']] }),
        rezervimetEFundit: await bookingService.findAll({
            userId: user?.roli === 'admin' ? undefined : user?.id,
            limit: 3,
            rendit: 'DESC',
        }),
    };
}

//paneli i adminit
export async function admin() {
    return {
        stats: await stats(),
        kerkesatNePritje: await bookingService.findAll({ statusi: 'ne-pritje' }),
        hapesirat: await Room.findAll({ order: [['id', 'ASC']] }),
    };
}

