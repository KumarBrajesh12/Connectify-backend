import mongoose, { Document, Schema, Model } from "mongoose";
import path from 'path';
import fs from 'fs';

// Define the interface for an interest category document
interface IInterestCategory extends Document {
  name: string;
  description: string;
  image: string; // Image field
  createdAt: Date;
  updatedAt: Date;
}

// Define the schema for an interest category
const interestCategorySchema: Schema<IInterestCategory> = new Schema<IInterestCategory>({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String, // Store the image filename or path
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Create the InterestCategory model
const InterestCategory: Model<IInterestCategory> = mongoose.model<IInterestCategory>('InterestCategory', interestCategorySchema);

// Ensure that the uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

export { InterestCategory, IInterestCategory };

// Remaining work in this will be use AWS or something else to store the image and videos