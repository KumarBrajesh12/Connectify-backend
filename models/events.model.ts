import mongoose, { Document, Schema, Model } from "mongoose";

interface IEvent extends Document {
  title: string;
  description: string;
  type: 'virtual' | 'in-person';
  dateTime: Date;
  duration: number;
  location?: string; // Optional for virtual events
  host: mongoose.Types.ObjectId;
  interestCategories: mongoose.Types.ObjectId[];
  registrationLink?: string;
  maxCapacity?: number; // Optional for in-person events
  attendees: mongoose.Types.ObjectId[];
  agenda: string;
  speakers: mongoose.Types.ObjectId[];
  networkingFormat: string;
  virtualPlatform?: string; // Optional
  cost?: number; // Optional
  sponsors?: string[]; // Optional
  contactInformation: string;
  createdAt: Date;
  updatedAt: Date;
}

// Define the schema for an event
const eventSchema: Schema<IEvent> = new Schema<IEvent>({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['virtual', 'in-person'],
    required: true,
  },
  dateTime: {
    type: Date,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
  location: {
    type: String,
  },
  host: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  interestCategories: [{
    type: Schema.Types.ObjectId,
    ref: 'InterestCategory',
  }],
  registrationLink: {
    type: String,
  },
  maxCapacity: {
    type: Number,
  },
  attendees: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  agenda: {
    type: String,
    required: true,
  },
  speakers: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  networkingFormat: {
    type: String,
    required: true,
  },
  virtualPlatform: {
    type: String,
  },
  cost: {
    type: Number,
  },
  sponsors: [{
    type: String,
  }],
  contactInformation: {
    type: String,
    required: true,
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

// Create the Event model
const Event: Model<IEvent> = mongoose.model<IEvent>('Event', eventSchema);

export { Event, IEvent };
