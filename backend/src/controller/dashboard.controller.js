import * as service from '../service/dashboard.service.js';

export const stats = async (req, res) => res.json(await service.stats());
export const home = async (req, res) => res.json(await service.home(req.user));
export const admin = async (req, res) => res.json(await service.admin()); //routes: autentiki + vetem Admin