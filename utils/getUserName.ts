import UserModel from "../models/user.model";

export const getUsernameById = async (userId: string) => {
  try {
    // Find the user by ID
    const user = await UserModel.findById(userId);

    // If user is not found, return null
    if (!user) {
      return null;
    }

    // Return the username
    return user.username;
  } catch (error) {
    console.error('Error fetching username:', error);
    throw new Error('Internal Server Error');
  }
};
