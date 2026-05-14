import Review from '../models/Review.js';
import Product from '../models/Product.js';

export async function listReviews(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const reviews = await Review.find({ product: product._id }).populate('user', 'name email');
    res.json({ data: reviews });
  } catch (error) {
    next(error);
  }
}

export async function createReview(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const { rating, comment } = req.body;
    if (!rating || !comment) return res.status(400).json({ message: 'Rating and comment are required.' });
    if (rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be between 1 and 5.' });

    const existingReview = await Review.findOne({ product: product._id, user: req.userId });
    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this product.' });
    }

    const review = await Review.create({
      user: req.userId,
      product: product._id,
      rating,
      comment,
    });

    res.status(201).json({ data: review });
  } catch (error) {
    next(error);
  }
}

export async function listAllReviews(req, res, next) {
  try {
    const reviews = await Review.find().populate('user', 'name email').populate('product', 'name slug');
    res.json({ data: reviews });
  } catch (error) {
    next(error);
  }
}
