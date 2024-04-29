import mongoose, { Document, Schema, Model } from "mongoose";
import { Page, IPage } from "./page.model";
import { IMessage } from "./messages.model";

interface IChannel extends Document {
  name: string;
  channelPhoto?: string;
  isChannelPublic: boolean;
  createdBy: mongoose.Types.ObjectId;
  followers: mongoose.Types.ObjectId[];
  teamMembers: mongoose.Types.ObjectId[];
  posts: mongoose.Types.ObjectId[];
  admins: mongoose.Types.ObjectId[];
  messages: IMessage[]; // Use IMessage interface
  pages: mongoose.Types.ObjectId[]; // Added pages field
}

const channelSchema: Schema<IChannel> = new Schema<IChannel>({
  name: {
    type: String,
    unique: true,
    required: true,
  },
  channelPhoto: String,
  isChannelPublic: {
    type: Boolean,
    required: true,
    default: true,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  followers: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  teamMembers: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  posts: [{
    type: Schema.Types.ObjectId,
    ref: 'Post',
  }],
  admins: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  messages: [{ 
    type: Schema.Types.ObjectId,
    ref: 'Message', // Reference the existing Message model
  }],
  pages: [{ 
    type: Schema.Types.ObjectId,
    ref: 'Page', // Reference the existing Page model
  }],
}, { timestamps: true });

channelSchema.pre('save', async function(this: IChannel, next) {
  // Create the default "general" page when a new channel is created
  if (this.isNew) {
    try {
      const defaultPage = new Page({ name: 'general', members: this.teamMembers, posts: [], pagePhoto: undefined });
      await defaultPage.save();
      this.pages.push(defaultPage._id);
    } catch (error) {
      console.error('Error creating default page:', error);
    }
  }
  next();
});

const Channel: Model<IChannel> = mongoose.model<IChannel>('Channel', channelSchema);

export { Channel, IChannel };
