import React from 'react';
import { BadgeCheck } from 'lucide-react';

interface VerifiedBadgeProps {
  compact?: boolean;
}

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({ compact = false }) => (
  <span
    title="Admin-verified sustainable business"
    className={`inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 font-semibold text-amber-800 ${
      compact ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-1 text-[10px]'
    }`}
  >
    <BadgeCheck className={compact ? 'h-3 w-3 fill-amber-200' : 'h-3.5 w-3.5 fill-amber-200'} />
    <span>Verified</span>
  </span>
);
