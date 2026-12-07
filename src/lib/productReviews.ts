import { Product, ProductReview } from '../types';

export const getProductRating = (product: Product, reviews: ProductReview[]) => {
  const productReviews = reviews.filter((review) => review.productId === product.id);
  if (productReviews.length === 0) return { rating: null, count: 0 };

  const average = productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length;
  return { rating: average, count: productReviews.length };
};
