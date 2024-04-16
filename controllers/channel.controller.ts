import { Request, Response } from "express";
import { Channel, IChannel } from "../models/channel.model";
import { Post } from "../models/post.model";
import { getCurrentUserId } from "../utils/authenticate";

// Function to create a new channel
export const createChannel = async (req: Request, res: Response) => {
    try {
      const { name, channelPhoto, isChannelPublic, followers, teamMembers, posts } = req.body;
  
      // Check if a channel with the same name already exists
      const existingChannel = await Channel.findOne({ name });
      if (existingChannel) {
        return res.status(400).json({ error: 'Channel name already exists' });
      }

      const createdBy = getCurrentUserId(req);
      
      // Create a new channel object
      const newChannel: IChannel = new Channel({
        name,
        channelPhoto,
        isChannelPublic,
        createdBy,
        followers,
        teamMembers,
        posts,
      });
  
      // Save the new channel to the database
      const savedChannel = await newChannel.save();
  
      res.status(201).json(savedChannel);
    } catch (error) {
      console.error();
      res.status(500).json({ error: `Error creating channel: ${error.message}` });
    }
};

  

// Function to update channel settings
export const updateChannelSetting = async (req: Request, res: Response) => {
  try {
    const channelId = req.params.id;
    const updatedData = req.body;
    const updatedChannel = await Channel.findByIdAndUpdate(channelId, updatedData, { new: true });
    res.status(200).json(updatedChannel);
  } catch (error) {
    console.error('Error updating channel:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Function to delete a channel
export const deleteChannel = async (req: Request, res: Response) => {
    try {
      const channelId = req.params.id;
  
      const existingChannel = await Channel.findById(channelId);
      if (!existingChannel) {
        return res.status(404).json({ error: 'Channel does not exist' });
      }
  
      await Channel.findByIdAndDelete(channelId);
      res.status(200).json({ message: 'Channel deleted successfully' });
    } catch (error) {
      console.error('Error deleting channel:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };
  

// Function to get all channels
export const getAllChannels = async (req: Request, res: Response) => {
  try {
    const channels = await Channel.find();
    res.status(200).json(channels);
  } catch (error) {
    console.error('Error fetching channels:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Function to create a new post in a channel
export const createChannelPost = async (req: Request, res: Response) => {
    try {
      const channelId = req.params.id;
      const { title, content } = req.body;
      
      // Check if the channel exists
      const existingChannel = await Channel.findById(channelId);
      if (!existingChannel) {
        return res.status(404).json({ error: 'Channel does not exist' });
      }

      // Get the ID of the user who created the post
      const createdBy = getCurrentUserId(req);
      if (!createdBy) {
        return res.status(401).json({ error: 'User not authenticated' });
      }
  
      // Create the post with createdBy and channel fields
      const newPost = await Post.create({ title, content, createdBy, channel: channelId });
  
      // Update the channel to include the new post
      existingChannel.posts.push(newPost._id);
      await existingChannel.save();
      
      res.status(201).json(newPost);
    } catch (error) {
      res.status(500).json({ error: `Error creating channel post: ${error.message}` });
    }
};
  
  

// Function to get all posts in a channel
export const getAllChannelPosts = async (req: Request, res: Response) => {
  try {
    const channelId = req.params.id;
    const posts = await Post.find({ channel: channelId });
    res.status(200).json(posts);
  } catch (error) {
    console.error('Error fetching channel posts:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
