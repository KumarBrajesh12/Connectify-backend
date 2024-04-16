import mongoose, { Document, Schema, Model } from 'mongoose';

interface IComment extends Document {
  content: string;
  commentedBy: mongoose.Types.ObjectId;
  likes: mongoose.Types.ObjectId[];
}

const commentSchema: Schema<IComment> = new Schema<IComment>({
  content: {
    type: String,
    required: true,
  },
  commentedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  likes: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
}, { timestamps: true });

const Comment: Model<IComment> = mongoose.model<IComment>('Comment', commentSchema);

export { Comment, IComment };
