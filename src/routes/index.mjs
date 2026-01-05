import { Router } from "express";
import rootRouter from './root.mjs';
import usersRouter from './users.mjs';
import articlesRouter from './articles.mjs';

const router = Router();

router.use('/users', usersRouter);
router.use('/articles', articlesRouter);
router.use('/', rootRouter);

export default router