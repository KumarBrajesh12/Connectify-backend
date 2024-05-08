import { Request, Response } from "express";
import { Message, IMessage } from "../models/messages.model";
import mongoose from 'mongoose';
import { getCurrentUserId } from "../utils/authenticate";
import { getUsernameById } from "../utils/getUserName";
import { getSocketIOInstance } from '../utils/socket';

export const sendMessage = async (req: Request, res: Response) => {
  try {
    // Validate input data
    const { receiver, content, file } = req.body;
    const sender = getCurrentUserId(req)
    if (!sender || !receiver || !content) {
      return res.status(400).json({ error: 'Sender, receiver, and content are required' });
    }

    // Save message to database
    const message: IMessage = new Message({ sender, receiver, content, file });
    const savedMessage = await message.save();

    // Get the Socket.IO instance
    const io = getSocketIOInstance();

    // Broadcast the new message to WebSocket clients
    io.emit('newMessage', savedMessage);

    res.status(201).json(savedMessage);
  } catch (error) {
    res.status(500).json({ error: `Error sending message: ${error.message}` });
  }
};

export const getMessagesBetweenUsers = async (req: Request, res: Response) => {
  try {
    const { user } = req.params;
    const CurrentUser = getCurrentUserId(req)
    if (!mongoose.Types.ObjectId.isValid(CurrentUser) || !mongoose.Types.ObjectId.isValid(user)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }

    // Fetch messages where sender is user1 and receiver is user2, or vice versa
    const messages = await Message.find({
      $or: [
        { sender: CurrentUser, receiver: user },
        { sender: user, receiver: CurrentUser }
      ]
    }).sort({ timestamp: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: `Internal Server Error ${error.message}` });
  }
};

export const editMessage = async (req: Request, res: Response) => {
  try {
    const messageId = req.params.messageId;
    const { content } = req.body;

    // Find the message by ID
    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    // Update the content and set isMessageEdited to true
    message.content = content;
    message.isMessageEdited = true;

    // Save the updated message to the database
    const updatedMessage = await message.save();

    res.status(200).json(updatedMessage);
  } catch (error) {
    console.error('Error editing message:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};



export const deleteMessage = async (req: Request, res: Response) => {
  try {
    const messageId = req.params.messageId;
    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' }); // Use return statement
    }
    await Message.findByIdAndDelete(messageId);
    res.status(200).json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


export const getConversations = async (req: Request, res: Response) => {
  try {
    const userId = getCurrentUserId(req);
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }

    // Get all messages where the current user is the sender or receiver
    const messages = await Message.find({
      $or: [
        { sender: userId },
        { receiver: userId }
      ]
    }).sort({ timestamp: -1 }); // Sort by timestamp in descending order

    // Group messages by conversation partner and get last message's timestamp for each conversation
    const conversations: { [key: string]: any } = {};
    for (const message of messages) {
      const otherUserId = message.sender.toString() === userId ? message.receiver.toString() : message.sender.toString();
      if (!conversations[otherUserId] || message.timestamp > conversations[otherUserId].timestamp) {
        const userName = await getUsernameById(otherUserId); // Await the getUsernameById function call
        conversations[otherUserId] = {
          lastMessageTime: message.timestamp,
          userName,
          senderId:otherUserId
        };
      }
    }

    // Convert conversations object into an array of objects
    const conversationsArray = Object.values(conversations);

    res.status(200).json(conversationsArray);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: `Internal Server Error ${error.message}` });
  }
};

