import express from 'express';
import { createChannel, updateChannelSetting, deleteChannel, getAllChannels, createChannelPost, getAllChannelPosts } from '../controllers/channel.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const channelRouter = express.Router();

// Create a new channel
channelRouter.post('/create-channel',authenticateUser, createChannel);

// Update channel settings
channelRouter.put('/:id',authenticateUser, updateChannelSetting);

// Delete a channel
channelRouter.delete('/:id',authenticateUser, deleteChannel);

// Get all channels
channelRouter.get('/', getAllChannels);

// Create a new post in a channel
channelRouter.post('/:id/posts', createChannelPost);

// Get all posts in a channel
channelRouter.get('/:id/posts', getAllChannelPosts);

export default channelRouter;
