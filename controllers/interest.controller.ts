import { Request, Response } from 'express';
import { InterestCategory } from '../models/interestCategories.model';

// Controller function to create a new interest category
export const createInterestCategory = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    const image = req.file?.filename; // Save the filename or path in the database

    if (!image) {
      throw new Error('No image uploaded');
    }

    const newCategory = new InterestCategory({
      name,
      description,
      image,
    });

    await newCategory.save();
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ message: `Error creating interest category: ${error.message}` });
  }
};

export const getAllInterestCategories = async (req: Request, res: Response) => {
    try {
        const interestCategories = await InterestCategory.find();
        res.json(interestCategories);
    } catch (error) {
        res.status(500).json({ message: `Error while fetching interest category: ${error.message}` });
    }
}


// Remaining operations are delete, update by the admin