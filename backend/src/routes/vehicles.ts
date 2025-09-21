import { Router } from 'express';
import { createVehicle, getAvailableVehicles } from '../controllers/vehicleController';
const router = Router();
router.post('/add-vehicle', createVehicle);
router.get('/available', getAvailableVehicles);
export default router;
