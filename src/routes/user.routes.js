import express from 'express';
import * as userCtrl from '../controllers/user.controller.js';

const router = express.Router();

router.route('/')
  .get(userCtrl.list)
  .post(userCtrl.create);

router.route('/:id')
  .get(userCtrl.get)
  .put(userCtrl.update)
  .delete(userCtrl.remove);

router.route('/:id/tasks')
  .get(userCtrl.getUserTasks);

export default router;
