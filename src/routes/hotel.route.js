import { Router } from 'express';
import { getAll, create, getOne, remover, update, addHotelImages} from '../controllers/hotel.controller.js';
import verifyToken from '../middlewares/verifyToken.js';
import upload from '../middlewares/upload.js';

const router = Router();

router.route('/hotels')
  .get(getAll)
  .post(verifyToken, create);

router.route('/hotels/:id')
  .get(getOne)
  .delete(verifyToken, remover)
  .put(verifyToken, update);

router.route('/hotels/:id/images')
  .post(verifyToken, upload.array('images'), addHotelImages);

export default router;