import { Router } from 'express';
import {
    getArticlesHandler,
    postArticlesHandler,
    getArticleByIdHandler,
    putArticleByIdHandler,
    deleteArticleByIdHandler
} from '../controllers/articles.mjs';
import {
    articleAccess,
} from '../middlewares/middlwares.mjs';


const router = Router();
router
    .route('/')
    .get(getArticlesHandler)
    .post(articleAccess, postArticlesHandler);

router
    .route('/:articleId')
  .get(getArticleByIdHandler)
  .put(articleAccess, putArticleByIdHandler)
  .delete(articleAccess, deleteArticleByIdHandler);

export default router;
