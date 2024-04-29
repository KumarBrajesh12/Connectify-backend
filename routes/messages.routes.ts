import express from 'express';
import { sendMessage, getMessagesBetweenUsers, editMessage, deleteMessage, getConversations } from '../controllers/messages.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const messageRouter = express.Router();

messageRouter.use(authenticateUser)

// Route to send a message
messageRouter.post('/send-message', sendMessage);

messageRouter.get('/', getConversations);

// Route to get messages between two users
messageRouter.get('/:user', getMessagesBetweenUsers);

// Route to edit a message
messageRouter.put('/:messageId', editMessage);

// Route to delete a message
messageRouter.delete('/:messageId', deleteMessage);

export default messageRouter;
