import { Router } from 'express';
import { createBooking } from '../controllers/bookingController';
const router = Router();
router.post('/book-vehicle', createBooking);
export default router;
