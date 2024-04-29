import express from 'express';
import { createInterestCategory } from '../controllers/interest.controller';
import { upload } from '../middlewares/upload.middleware';

const interestRouter = express.Router();

// Route for creating an interest category with image upload
interestRouter.post('/create-categories', upload.single('image'), createInterestCategory);

//Route for the get all the interest category
interestRouter.get('/', createInterestCategory);


export default interestRouter;

// Remaining route we will implement further