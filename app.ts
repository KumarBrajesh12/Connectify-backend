// server.ts

import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from 'http'; // Import HTTP module
import { startWebSocketServer } from './utils/socket'; // Import WebSocket server initialization function

import connectToDB from './db/dbConnection';
import userRouter from './routes/user.route';
import pageRouter from './routes/pages.route';
import channelRoute from './routes/channel.routes';
import messageRoute from './routes/messages.routes';
import interestRouter from './routes/interestCategory.routes';
import eventsRouter from './routes/events.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Database connection
connectToDB();

// Create HTTP server and start WebSocket server
const server = http.createServer(app);
startWebSocketServer(server); // Initialize WebSocket server

// Routes
app.use('/user', userRouter);
app.use('/pages', pageRouter);
app.use('/channels', channelRoute);
app.use('/conversations', messageRoute);
app.use('/interestCategories', interestRouter);
app.use('/events', eventsRouter)

// Start the server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
