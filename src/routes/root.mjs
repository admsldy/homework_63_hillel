import { Router } from 'express';
import { getRootHandler } from '../controllers/root.mjs';
import { logRequests} from '../middlewares/middlwares.mjs'

const router = Router();

router
    .route('/')
    .get(logRequests, getRootHandler);

router.get('/theme/:theme', (req, res) => {
  const { theme } = req.params;
  const from = req.query.from || '/users';

  if (theme !== 'light' && theme !== 'dark') {
    return res.status(400).send('Invalid theme');
  }

  res.cookie('theme', theme, {
    maxAge: 1000 * 60 * 60 * 24
  });

  res.redirect(from);
});


export default router;

