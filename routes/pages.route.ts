// routes/pages.js

import express from 'express';
import { getAllPagesWithPostCount, getPostsForPage } from '../controllers/page.controller';

const pageRouter = express.Router();

pageRouter.get('/', getAllPagesWithPostCount);
pageRouter.get('/:pageId', getPostsForPage);

export default pageRouter;
