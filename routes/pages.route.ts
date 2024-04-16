// routes/pages.js

import express from 'express';
import { getAllPages, getAllPostsOfPage } from '../controllers/page.controller';

const pageRouter = express.Router();

pageRouter.get('/', getAllPages);
pageRouter.get('/:pageId', getAllPostsOfPage);

export default pageRouter;
