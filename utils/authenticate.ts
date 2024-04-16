import { Request } from 'express';
import jwt from 'jsonwebtoken';

interface DecodedToken {
  userId: string; // Assuming the user ID is stored in the JWT payload
  // Add other properties if needed
}

// Function to extract the user's ObjectId from the JWT token
export const getCurrentUserId = (req: Request): string | null => {
  // Retrieve the JWT token from the request headers or cookies
  const token = req.headers.authorization?.split(' ')[1]; // Assuming the token is sent in the Authorization header
  
  if (!token) {
    // If no token is found, return null
    return null;
  }

  try {
    // Decode the JWT token to extract the payload
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET) as DecodedToken;

    // Extract and return the user's ObjectId from the decoded token
    return decodedToken.userId;
  } catch (error) {
    // If there's an error decoding the token, return null
    console.error('Error decoding JWT token:', error);
    return null;
  }
};
