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
import { scheduleEmailNotifications } from './utils/mailerService/eventNotification';
import userStoryRouter from './routes/userStory.routes';


dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());


// Database connection
connectToDB();
// const eventName = 'Networking Event';
// const attendeeEmails = ['kumarbrajesh6264@gmail.com','kbrc0112@gmail.com' ,'rohityadav96980@gmail.com']; // Replace with actual attendee emails

// scheduleEmailNotifications(eventName, attendeeEmails);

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
app.use('/user-story', userStoryRouter)

// Start the server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
