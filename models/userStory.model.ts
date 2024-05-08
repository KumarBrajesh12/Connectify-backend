import mongoose, { Document, Schema, Model } from "mongoose";

interface IUserStory extends Document {
  title: string;
  content: string;
  createdAt: Date;
}

const userStorySchema: Schema<IUserStory> = new Schema<IUserStory>({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const UserStory: Model<IUserStory> = mongoose.model<IUserStory>(
  "UserStory",
  userStorySchema
);

export { UserStory, IUserStory };
