import mongoose, { Document, Schema } from "mongoose";

interface IUser {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  profilePhoto?: string,
  refreshToken: string | null;
  isProfilePublic: boolean;
  dateOfBirth?: Date;
  profilePicture?: string;
  bio?: string;
  location?: string;
  phoneNumber?: string;
  socialMedia?: {
    linkedIn?: string;
    twitter?: string;
    instagram?: string;
    facebook?: string;
  };
  preferences?: {
    language?: string;
    theme?: string;
    notifications?: boolean;
  };
  accountStatus?: string;
  roles?: string[];
}

const userSchema = new Schema<IUser & Document>({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  profilePhoto:{
    type: String,
  },
  refreshToken: {
    type: String,
    default: null,
  },
  isProfilePublic: {
    type: Boolean,
    default: true, // Default to public profile
  },
  dateOfBirth: {
    type: Date,
  },
  profilePicture: {
    type: String,
  },
  bio: {
    type: String,
  },
  location: {
    type: String,
  },
  phoneNumber: {
    type: String,
  },
  socialMedia: {
    linkedIn: {
      type: String,
    },
    twitter: {
      type: String,
    },
    instagram: {
        type: String,
      },
    facebook: {
      type: String,
    },
  },
  preferences: {
    language: {
      type: String,
    },
    theme: {
      type: String,
    },
    notifications: {
      type: Boolean,
      default: true,
    },
  },
  accountStatus: {
    type: String,
    default: "active",
  },
  roles: {
    type: [String],
    default: ["user"],
  },
});

const UserModel = mongoose.model<IUser & Document>("User", userSchema);

export default UserModel;