import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import connectToDB from './db/dbConnection';
import userRouter from './routes/user.route';
import pageRouter from './routes/pages.route';
import postRoutes from './routes/post.routes'

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Database connection
connectToDB();

// Routes
app.use('/user', userRouter);
app.use('/pages', pageRouter);
app.use('/posts', postRoutes)

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});