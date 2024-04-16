import express from 'express';
import { createPost, deletePost, updatePost } from '../controllers/post.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const postRouter = express.Router();

// Route for creating a new post
postRouter.use(authenticateUser);
postRouter.post('/create-post', createPost);
postRouter.put('/:postId', updatePost);
postRouter.delete('/:postId', deletePost);
postRouter.put('/:postId', updatePost)

export default postRouter;
