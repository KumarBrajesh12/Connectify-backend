import mongoose, { Document, Schema, Model } from 'mongoose';

interface ILike extends Document {
  likedBy: mongoose.Types.ObjectId;
  targetType: string;
  targetId: mongoose.Types.ObjectId;
}

const likeSchema: Schema<ILike> = new Schema<ILike>({
  likedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  targetType: {
    type: String,
    required: true,
  },
  targetId: {
    type: Schema.Types.ObjectId,
    required: true,
  },
}, { timestamps: true });

const Like: Model<ILike> = mongoose.model<ILike>('Like', likeSchema);

export { Like, ILike };
