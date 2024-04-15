// models/Page.js
import mongoose, { Document, Schema } from "mongoose";
const pageSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  // Add other fields as needed
});

const Page = mongoose.model('Page', pageSchema);

export default Page;
