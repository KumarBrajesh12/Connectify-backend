import { Request, Response } from "express";
import { UserStory, IUserStory } from "../models/userStory.model";

// Create a new user story
export const createUserStory = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    if(!title || !content){
        res.status(422).json({message:"title or content is missing"});
    }
    const userStory: IUserStory = new UserStory({ title, content });
    const savedUserStory = await userStory.save();
    res.status(201).json(savedUserStory);
  } catch (error) {
    console.error("Error creating user story:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get all user stories
export const getUserStories = async (req: Request, res: Response) => {
  try {
    const userStories = await UserStory.find();
    res.status(200).json(userStories);
  } catch (error) {
    console.error("Error fetching user stories:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Delete a user story by ID
export const deleteUserStory = async (req: Request, res: Response) => {
  try {
    const userStoryId = req.params.userStoryId;
    await UserStory.findByIdAndDelete(userStoryId);
    res.status(200).json({ message: "User story deleted successfully" });
  } catch (error) {
    console.error("Error deleting user story:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
