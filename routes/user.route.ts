import express from 'express';
import { createUser, deleteUser, updateUser, getUserDetails, loginUser, getAllUsers , refreshAccessToken } from '../controllers/user.controller';
import { authenticateUser } from '../middlewares/auth.middleware';
import { refreshAccessTokenMiddleware } from '../middlewares/refreshToken.middleware'

const userRouter = express.Router();

userRouter.post('/signup', createUser);

userRouter.post('/login', loginUser);

userRouter.post('/refreshAccessToken', refreshAccessTokenMiddleware, refreshAccessToken);

userRouter.use(authenticateUser);

userRouter.get('/getAllUsers', getAllUsers);

userRouter.get('/:id', getUserDetails);

userRouter.delete('/:id', deleteUser);

userRouter.put('/:id', updateUser);

export default userRouter;