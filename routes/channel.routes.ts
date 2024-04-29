import express from 'express';
import { createChannel, updateChannelSetting, deleteChannel, getAllChannels, createChannelPost, getAllChannelPosts, deleteChannelPost } from '../controllers/channel.controller';
import { authenticateUser } from '../middlewares/auth.middleware';

const channelRouter = express.Router();

// Create a new channel
channelRouter.post('/create-channel',authenticateUser, createChannel);

// Update channel settings
channelRouter.put('/:channelId',authenticateUser, updateChannelSetting);

// Delete a channel
channelRouter.delete('/:channelId',authenticateUser, deleteChannel);

// Get all channels
channelRouter.get('/', getAllChannels);

// Create a new post in a channel
channelRouter.post('/:channelId/posts',authenticateUser, createChannelPost);

// Get all posts in a channel
channelRouter.get('/:channelId/posts', getAllChannelPosts);

// Delete channel post
channelRouter.delete('/:channelId/:postId',authenticateUser, deleteChannelPost);

//Create page on the specific channel
channelRouter.post('/:channelId/:postId',authenticateUser, deleteChannelPost);


export default channelRouter;
