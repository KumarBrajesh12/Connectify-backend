import express from 'express';
import { createPost } from '../controllers/post.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const postRouter = express.Router();

// Route for creating a new post
postRouter.use(authenticateUser);
postRouter.post('/', createPost);

export default postRouter;
