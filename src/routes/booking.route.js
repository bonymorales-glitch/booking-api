import { Router } from 'express';
import { getAll, create, getOne, remover, update} from '../controllers/booking.controller.js';
import verifyToken from '../middlewares/verifyToken.js';


const router = Router();

router.use(verifyToken);
router.route('/bookings')
  .get(getAll)
  .post(create);

router.route('/bookings/:id')
  .get(getOne)
  .delete(remover)
  .put(update);

export default router;