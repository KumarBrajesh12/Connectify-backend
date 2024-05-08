import express from "express";
import {
  createUserStory,
  getUserStories,
  deleteUserStory,
} from "../controllers/userStory.controller";
import { authenticateUser } from "../middlewares/auth.middleware";
import { deleteExpiredStoriesMiddleware } from "../middlewares/deleteExpiredStories";

const userStoryRouter = express.Router();

userStoryRouter.use(authenticateUser);
userStoryRouter.use(deleteExpiredStoriesMiddleware);
// Route to create a new user story
userStoryRouter.post("/create-story", createUserStory);

// Route to get all user stories
userStoryRouter.get("/", getUserStories);

// Route to delete a user story by ID
userStoryRouter.delete("/:userStoryId", deleteUserStory);

export default userStoryRouter;
