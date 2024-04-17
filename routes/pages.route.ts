import express from 'express';
import { createPage, createPostInPage, deletePostInPage, getAllPages, getAllPostsOfPage, updatePostInPage } from '../controllers/page.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const pageRouter = express.Router();

pageRouter.get('/', getAllPages);
pageRouter.get('/:pageId', getAllPostsOfPage);

pageRouter.use(authenticateUser);

pageRouter.post('/:pageId/create-post', createPostInPage);

// Route for updating a post in a page
pageRouter.put('/:pageId/:postId', updatePostInPage);

// Route for deleting a post in a page
pageRouter.delete('/:pageId/:postId', deletePostInPage);

pageRouter.post('/', createPage)

export default pageRouter;
