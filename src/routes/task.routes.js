import express from 'express';
import * as taskCtrl from '../controllers/task.controller.js';

const router = express.Router();

router.route('/')
  .get(taskCtrl.list)
  .post(taskCtrl.create);

router.route('/:id')
  .get(taskCtrl.get)
  .put(taskCtrl.update)
  .delete(taskCtrl.remove);

export default router;
