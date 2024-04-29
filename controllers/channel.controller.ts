import { Request, Response } from "express";
import { Channel, IChannel } from "../models/channel.model";
import { Post } from "../models/post.model";
import { getCurrentUserId } from "../utils/authenticate";
import { Page } from "../models/page.model";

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
        teamMembers:[createdBy],
        posts,
        admins: [createdBy], // Set the createdBy user as the admin
      });
  
      // Save the new channel to the database
      const savedChannel = await newChannel.save();
  
      res.status(201).json(savedChannel);
    } catch (error) {
      console.error('Error creating channel:', error);
      res.status(500).json({ error: `Error creating channel: ${error.message}` });
    }
};  

// Function to update channel settings

export const updateChannelSetting = async (req: Request, res: Response) => {
  try {
    const channelId = req.params.channelId;
    const updatedData = req.body;
    
    const currentUserId:any = getCurrentUserId(req);

    const channel = await Channel.findById(channelId);
    if (!channel) {
      return res.status(404).json({ error: 'Channel not found' });
    }

    // Check if the current user is an admin of the channel
    if (!channel.admins.includes(currentUserId)) {
      return res.status(403).json({ error: 'Unauthorized: Only admins can update channel settings' });
    }

    // Update the channel settings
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
      const channelId = req.params.channelId;
      const currentUserId:any = getCurrentUserId(req);
  
      const existingChannel = await Channel.findById(channelId);
      if (!existingChannel) {
        return res.status(404).json({ error: 'Channel does not exist' });
      }

      // Check if the current user is an admin of the channel
      if (!existingChannel.admins.includes(currentUserId)) {
        return res.status(403).json({ error: 'Unauthorized: Only admins can delete this channel' });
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
      const currentUserId:any = getCurrentUserId(req);
  
      // Find all channels
      let channels = await Channel.find();
  
      // Filter channels based on visibility
      channels = channels.filter(channel => {
        // If the channel is public, return true
        if (channel.isChannelPublic) {
          return true;
        }
        
        // If the user is an admin or team member or follower of the channel, return true
        if (channel.admins.includes(currentUserId) || channel.teamMembers.includes(currentUserId) || channel.followers.includes(currentUserId)) {
          return true;
        }
        return false;
      });
  
      res.status(200).json(channels);
    } catch (error) {
      console.error('Error fetching channels:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };
  

// Function to create a new post in a channel
export const createChannelPost = async (req: Request, res: Response) => {
    try {
        const channelId = req.params.channelId;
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

        // Check if the user is an admin or a team member of the channel
        const isAdmin = existingChannel.admins.some(admin => admin.equals(createdBy));
        const isTeamMember = existingChannel.teamMembers.some(member => member.equals(createdBy));
        if (!isAdmin && !isTeamMember) {
            return res.status(403).json({ error: 'User not authorized to post on this channel' });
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
        const channelId = req.params.channelId;
        const currentUser:any = getCurrentUserId(req); 
        const channel = await Channel.findById(channelId);
        if (!channel) {
            return res.status(404).json({ error: 'Channel not found' });
        }

        // Check if the user is an admin or team member of the channel
        const isAdmin = channel.admins.includes(currentUser);
        const isTeamMember = channel.teamMembers.includes(currentUser);

        let posts;
        if (channel.isChannelPublic || isAdmin || isTeamMember) {
            // If the channel is public or the user is admin or team member, return all posts
            posts = await Post.find({ channel: channelId });
        } else {
            // If the channel is private and the user is not admin or team member, return only public posts
            posts = await Post.find({ channel: channelId, isPostPublic: true });
        }

        res.status(200).json(posts);
    } catch (error) {
        console.error('Error fetching channel posts:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Function to delete post in a channel
export const deleteChannelPost = async (req: Request, res: Response) => {
  try {
      const postId = req.params.postId;
      const currentUserId = getCurrentUserId(req);
      const channelId  = req.params.channelId;

      // Find the post
      const existingPost = await Post.findById(postId);

      // Check if the post exists
      if (!existingPost) {
          return res.status(404).json({ error: 'Post not found' });
      }

      // Check if the current user is the creator of the post or admin of the channel
      if (existingPost.createdBy.toString() !== currentUserId && !isAdminOrMemberOfChannel(channelId, currentUserId)) {
          return res.status(403).json({ error: 'Unauthorized: You are not authorized to delete this post' });
      }

      // Delete the post
      await Post.findByIdAndDelete(postId);

      // Remove the post's object ID from the channel's posts array
      const channel = await Channel.findById(channelId);
      if (!channel) {
          return res.status(404).json({ error: 'Channel not found' });
      }
      channel.posts = channel.posts.filter(post => post.toString() !== postId);
      await channel.save();

      // Return success message
      res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
      console.error('Error deleting post:', error);
      res.status(500).json({ error: 'Internal Server Error' });
  }
};

const isAdminOrMemberOfChannel = async (channelId: string, userId: any): Promise<boolean> => {
  const channel = await Channel.findById(channelId).populate('teamMembers', 'admins');
  if (!channel) {
      return false;
  }
  const user = channel.teamMembers.find(member => member._id.toString() === userId);
  return user !== undefined || channel.admins.includes(userId);
};

