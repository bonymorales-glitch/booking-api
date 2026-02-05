import { Router } from 'express';
import { getAll, remover} from '../controllers/image.controller.js';
import verifyToken from '../middlewares/verifyToken.js';


const router = Router();

router.route('/images')
  .get(verifyToken, getAll);


router.route('/images/:id')
   .delete(verifyToken, remover);
  

export default router;