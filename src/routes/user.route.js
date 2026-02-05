import { Router } from 'express';
import { getAll, create, getOne, remover, update, login} from '../controllers/user.controller.js';
import verifyToken from '../middlewares/verifyToken.js';

const router = Router();

router.route('/users')
  .get(verifyToken, getAll)
  .post(create);

router.route('/users/login')
.post(login);


router.route('/users/:id')
  .get(verifyToken, getOne)
  .delete(verifyToken, remover)
  .put(verifyToken, update);

export default router;