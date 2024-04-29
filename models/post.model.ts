import mongoose, { Document, Schema, Model } from "mongoose";

// Define the interface for a post document
interface IPost extends Document {
  title: string;
  content: string;
  file?: string;
  isPostPublic: boolean;
  createdBy: mongoose.Types.ObjectId;
  page: mongoose.Types.ObjectId;
  channel: mongoose.Types.ObjectId;
  likes: mongoose.Types.ObjectId[];
  comments: {
    user: mongoose.Types.ObjectId;
    text: string;
    createdAt: Date;
  }[];
  // Add other fields as needed
}

// Define the schema for a post
const postSchema: Schema<IPost> = new Schema<IPost>({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  file:{
    type:String,
  },
  isPostPublic:{
    type: Boolean,
    required: true,
    default: true,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  page: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Page',
  },
  channel: {
    type: Schema.Types.ObjectId,
    ref: 'Channel',
  },
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
    }
  ],
  comments: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      text: {
        type: String,
        required: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    }
  ],
  // Add other fields as needed
});

// Create the Post model
const Post: Model<IPost> = mongoose.model<IPost>('Post', postSchema);

export { Post, IPost };
