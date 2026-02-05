import { Router } from 'express';
import UserRouter from './user.route.js';
import CityRouter from './city.route.js';
import HotelRouter from './hotel.route.js';
import ImageRouter from './image.route.js';
import BookingRouter from './booking.route.js';
import ReviewRouter from './review.route.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Bienvenido Booking API' });
});

router.use('/api', UserRouter);
router.use('/api', CityRouter);
router.use('/api', HotelRouter);
router.use('/api', ImageRouter);
router.use('/api', BookingRouter);
router.use('/api', ReviewRouter);

export default router;