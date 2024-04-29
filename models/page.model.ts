import mongoose, { Document, Schema, Model } from "mongoose";

// Define the interface for a page document
interface IPage extends Document {
  name: string;
  pagePhoto?: string;
  posts: mongoose.Types.ObjectId[];
  members: mongoose.Types.ObjectId[]; // Added members field
}

// Define the schema for a page
const pageSchema: Schema<IPage> = new Schema<IPage>({
  name: {
    type: String,
    required: true,
  },
  pagePhoto: String,
  posts: [{
    type: Schema.Types.ObjectId,
    ref: 'Post',
  }],
  members: [{ // Define members field as an array of ObjectIds referencing the User model
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  // Add other fields as needed
});

// Create the Page model
const Page: Model<IPage> = mongoose.model<IPage>('Page', pageSchema);

export { Page, IPage };
