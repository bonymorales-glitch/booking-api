import { Router } from 'express';
import { getAll, create, getOne, remover, update} from '../controllers/review.controller.js';
import verifyToken from '../middlewares/verifyToken.js';

const router = Router();

router.route('/reviews')
  .get(getAll)
  .post(verifyToken, create);

//router.use(verifyToken);
router.route('/reviews/:id')
  .get(getOne)
  .delete(verifyToken,remover)
  .put(verifyToken, update);

export default router;