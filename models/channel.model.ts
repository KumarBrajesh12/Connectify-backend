import mongoose, { Document, Schema, Model } from "mongoose";

interface IChannel extends Document {
  name: string;
  channelPhoto?: string;
  isChannelPublic: boolean;
  createdBy: mongoose.Types.ObjectId;
  followers: mongoose.Types.ObjectId[];
  teamMembers: mongoose.Types.ObjectId[];
  posts: mongoose.Types.ObjectId[];
  admins: mongoose.Types.ObjectId[];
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
  admins :[{
    type : Schema.Types.ObjectId,
    ref: 'User'
  }]
}, { timestamps: true });

const Channel: Model<IChannel> = mongoose.model<IChannel>('Channel', channelSchema);

export { Channel, IChannel };
