import { Router } from 'express';
import { getAll, create, getOne, remover, update} from '../controllers/city.controller.js';
import verifyToken from '../middlewares/verifyToken.js';


const router = Router();

router.route('/cities')
  .get(getAll)
  .post(verifyToken, create);

router.route('/cities/:id')
  .get(getOne)
  .delete(verifyToken, remover)
  .put(verifyToken, update);

export default router;