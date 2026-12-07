import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number | null;
  count?: number;
  size?: 'sm' | 'md';
}

export const StarRating: React.FC<StarRatingProps> = ({ rating, count, size = 'sm' }) => {
  const iconClassName = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  if (rating === null) {
    return <span className="text-[11px] text-[#718078]">No reviews yet</span>;
  }

  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      <span className="inline-flex items-center gap-0.5 text-[#E6B84A]">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={`${iconClassName} ${index < Math.round(rating) ? 'fill-current' : ''}`}
          />
        ))}
      </span>
      <span className="text-[11px] font-semibold tabular-nums text-[#26332B]">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-[11px] text-[#718078]">({count})</span>}
    </span>
  );
};
