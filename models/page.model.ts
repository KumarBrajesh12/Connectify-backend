import mongoose, { Document, Schema, Model } from "mongoose";

// Define the interface for a page document
interface IPage extends Document {
  name: string;
  // Add other fields as needed
}

// Define the schema for a page
const pageSchema: Schema<IPage> = new Schema<IPage>({
  name: {
    type: String,
    required: true,
  },
  // Add other fields as needed
});

// Create the Page model
const Page: Model<IPage> = mongoose.model<IPage>('Page', pageSchema);

export { Page, IPage };
