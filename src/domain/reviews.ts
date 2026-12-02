export interface GoogleReview {
  reviewId: string;
  authorName: string;
  authorUri?: string;
  authorPhoto?: string;
  guideBadge?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime: string;
}

export interface GoogleReviewsPayload {
  verified: boolean;
  placeId: string;
  businessName: string;
  fetchLimit: number;
  displayLimit: number;
  rating: number;
  userRatingCount: number;
  updatedAt: string;
  reviews: GoogleReview[];
}

export function selectLatestFiveStars(
  reviews: readonly GoogleReview[],
  displayLimit = 20
): GoogleReview[] {
  return [...reviews]
    .filter((r) => r.rating === 5 && Boolean(r.text?.trim()))
    .sort((a, b) => Date.parse(b.publishTime) - Date.parse(a.publishTime))
    .slice(0, displayLimit);
}

export function splitReviewsForDualMarquee(reviews: readonly GoogleReview[]): {
  row1: GoogleReview[];
  row2: GoogleReview[];
} {
  if (reviews.length <= 1) {
    return { row1: [...reviews], row2: [] };
  }
  const splitAt = Math.ceil(reviews.length / 2);
  return {
    row1: reviews.slice(0, splitAt),
    row2: reviews.slice(splitAt)
  };
}
