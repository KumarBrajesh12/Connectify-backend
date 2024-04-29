import mongoose, { Document, Schema, Model } from "mongoose";

interface IMessage extends Document {
  sender: mongoose.Types.ObjectId;
  receiver: mongoose.Types.ObjectId; // Added receiver field
  content?: string;
  timestamp: Date;
  isMessageEdited: Boolean;
  file?: {
    filename: string;
    contentType: string;
    size: number;
  };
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
  receiver: { // Added receiver field
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: String,
  timestamp: {
    type: Date,
    default: Date.now,
  },
  isMessageEdited: {
    type: Boolean,
    default : false,
  },
  file: {
    filename: String,
    contentType: String,
    size: Number,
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

// Validate file size before saving
messageSchema.pre<IMessage>('save', function(next) {
  const message = this;
  if (message.file && message.file.size > 2 * 1024 * 1024) { // 2 MB limit
    return next(new Error('File size exceeds the limit of 2 MB'));
  }
  next();
});

const Message: Model<IMessage> = mongoose.model<IMessage>('Message', messageSchema);

export { Message, IMessage };
