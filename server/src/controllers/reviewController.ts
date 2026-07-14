import { Request, Response } from 'express';
import Review from '../models/Review';

export const getReviews = async (req: Request, res: Response) => {
  try {
    const reviews = await Review.find({ serviceId: req.params.serviceId })
      .populate('userId', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch reviews', error });
  }
};

export const createReview = async (req: Request, res: Response) => {
  try {
    const review = await Review.create({ ...req.body, userId: (req as any).user?.id });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create review', error });
  }
};
