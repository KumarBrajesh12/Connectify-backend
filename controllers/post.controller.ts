import mongoose from "mongoose";
import {Post} from "../models/post.model";
import {Page} from "../models/page.model";
import { getCurrentUserId } from "../utils/authenticate";

export const createPost = async (req, res) => {
  try {
    const { title, content, page } = req.body;

    // Validate that 'page' is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(page)) {
      return res.status(400).json({ error: "Invalid page ObjectId" });
    }

    // Check if the page exists in the database
    const existingPage = await Page.findById(page);
    if (!existingPage) {
      return res.status(404).json({ error: "Page not found" });
    }
    const createdBy = getCurrentUserId(req);

    // Create a new post object
    const newPost = new Post({
      title,
      content,
      page,
      createdBy,
    });

    // Save the new post to the database
    const savedPost = await newPost.save();

    // Return the saved post in the response
    res.status(201).json(savedPost);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const updatePost = async (req, res) => {
  try {
  } catch (error) {}
};

export const deletePost = async (req, res) => {
  try {
  } catch (error) {}
};

