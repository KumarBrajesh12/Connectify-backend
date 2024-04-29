import express from 'express';
import { createEvent, getAllEvents, getEventById, updateEventById, deleteEventById } from '../controllers/events.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const eventsRouter = express.Router();

// Route to get all events
eventsRouter.get('/', getAllEvents);

// Route to get an event by ID
eventsRouter.get('/:eventId', getEventById);

eventsRouter.use(authenticateUser);

// Route to create an event
eventsRouter.post('/create-event', createEvent);

// Route to update an event by ID
eventsRouter.put('/:eventId', updateEventById);

// Route to delete an event by ID
eventsRouter.delete('/:eventId', deleteEventById);

export default eventsRouter;
