import mongoose, { Document, Schema, Model } from "mongoose";

interface IMessage extends Document {
  sender: mongoose.Types.ObjectId; 
  content: string;
  timestamp: Date;
  reactions: {
    user: mongoose.Types.ObjectId;
    reaction: string;
    timestamp: Date;
  }[];
}

const messageSchema: Schema<IMessage> = new Schema<IMessage>({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  reactions: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      reaction: {
        type: String,
        required: true,
      },
      timestamp: {
        type: Date,
        default: Date.now,
      },
    }
  ],
});

const Message: Model<IMessage> = mongoose.model<IMessage>('Message', messageSchema);

export { Message, IMessage };
