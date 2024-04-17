import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { getCurrentUserId } from '../utils/authenticate';
import { Page } from '../models/page.model';
import { Post } from '../models/post.model';

export const getAllPages = async (req: Request, res: Response) => {
  try {
    const pages = await Page.find();
    const pagesWithPosts = await Promise.all(pages.map(async (page) => {
      const postCount = await Post.countDocuments({ page: page._id });
      return {
        _id: page._id,
        name: page.name,
        postCount: postCount
      };
    }));
    res.json(pagesWithPosts);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createPage = async (req: Request, res: Response) => {
  try {
    // Extracting necessary data from the request body
    const { name, pagePhoto, posts } = req.body;

    // Create a new page object
    const newPage = new Page({
      name,
      pagePhoto,
      posts,
    });

    // Save the new page to the database
    const savedPage = await newPage.save();

    // Return the saved page in the response
    res.status(201).json(savedPage);
  } catch (error) {
    console.error('Error creating page:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getAllPostsOfPage = async (req: Request, res: Response) => {
  const pageId = req.params.pageId;
  try {
    const posts = await Post.find({ page: pageId, isPostPublic: true });
    res.json(posts);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const changeVisibilityOfPost = async (req: Request, res: Response) => {
  try {
    const postId = req.params.postId;
    const { isPostPublic } = req.body;

    // Check if the post exists
    const existingPost = await Post.findById(postId);
    if (!existingPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // Check if the current user is authorized to change visibility
    const currentUserId = getCurrentUserId(req);
    if (existingPost.createdBy.toString() !== currentUserId) {
      return res.status(403).json({ error: 'Unauthorized: You are not the creator of this post' });
    }

    // Update the visibility of the post
    existingPost.isPostPublic = isPostPublic;
    await existingPost.save();

    res.status(200).json(existingPost);
  } catch (error) {
    console.error('Error updating post visibility:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createPostInPage = async (req: Request, res: Response) => {
  try {
    const { title, content, isPostPublic } = req.body;
    const pageId = req.params.pageId;

    if (!mongoose.Types.ObjectId.isValid(pageId)) {
      return res.status(400).json({ error: 'Invalid page ObjectId' });
    }

    const existingPage = await Page.findById(pageId);
    if (!existingPage) {
      return res.status(404).json({ error: 'Page not found' });
    }

    const createdBy = getCurrentUserId(req);

    const newPost = new Post({
      title,
      content,
      isPostPublic,
      page: pageId,
      createdBy,
    });

    const savedPost = await newPost.save();

    existingPage.posts.push(savedPost._id);
    await existingPage.save();

    res.status(201).json(savedPost);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updatePostInPage = async (req: Request, res: Response) => {
  try {
    const updatedData = req.body;
    const postId = req.params.postId;

    // Find the post
    const existingPost = await Post.findById(postId);

    // Check if the post exists
    if (!existingPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // Check if the current user is the creator of the post
    const currentUserId = getCurrentUserId(req);
    if (existingPost.createdBy.toString() !== currentUserId) {
      return res.status(403).json({ error: 'Unauthorized: You are not the creator of this post' });
    }

    // Update the post
    const updatedPost = await Post.findByIdAndUpdate(postId, updatedData, { new: true });

    // Check if the updated post exists (this check is necessary because findByIdAndUpdate returns null if the document doesn't exist)
    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.status(200).json(updatedPost);
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ error: `Error updating post: ${error.message}` });
  }
};




export const deletePostInPage = async (req: Request, res: Response) => {
  try {
    const postId = req.params.postId;

    const existingPost = await Post.findById(postId);
    if (!existingPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const currentUserId = getCurrentUserId(req);
    if (existingPost.createdBy.toString() !== currentUserId) {
      return res.status(403).json({ error: 'Unauthorized: You are not the creator of this post' });
    }

    await Post.findByIdAndDelete(postId);

    const pageId = req.params.pageId;
    const page = await Page.findById(pageId);
    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }

    page.posts = page.posts.filter((post) => post.toString() !== postId);
    await page.save();

    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
