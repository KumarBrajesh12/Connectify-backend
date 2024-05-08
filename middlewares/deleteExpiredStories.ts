import cron from "node-cron";
import { Request, Response, NextFunction } from "express";
import { UserStory } from "../models/userStory.model"; // Import your UserStory model

// Function to delete expired user stories
const deleteExpiredStories = async () => {
  const expirationTime = new Date(Date.now() - (60 * 60 * 24 * 1000)); // Subtract 24 hours to match the expiration time
  await UserStory.deleteMany({ createdAt: { $lt: expirationTime } });
};

// Middleware function to delete expired stories
const deleteExpiredStoriesMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Call the function to delete expired stories
    await deleteExpiredStories();
    next();
  } catch (error) {
    res.status(500).json({ message: `Error deleting expired stories: ${error.message}` });
  }
};

// Schedule the deleteExpiredStories function to run every minute
cron.schedule("* * * * *", deleteExpiredStories);

export { deleteExpiredStoriesMiddleware };
