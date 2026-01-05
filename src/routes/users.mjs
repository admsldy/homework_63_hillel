import {Router} from 'express';
import {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler,
    putUserByIdHandler,
    deleteUserByIdHandler,
    signUp,
    login
} from '../controllers/users.mjs';
import {
    validateUserInput
} from '../middlewares/middlwares.mjs';

import checkAuth from '../middlewares/auth.js';

const router = Router();

router
  .route('/sign-up')
  .post(signUp)

router
  .route('/login')
  .post(login)

router
    .route('/')
    .get(getUsersHandler)
    .post(checkAuth, validateUserInput, postUsersHandler);

router
    .route('/:userId')
    .get(getUserByIdHandler)
    .put(checkAuth, validateUserInput, putUserByIdHandler)
    .delete(checkAuth, deleteUserByIdHandler);

export default router;