import React from 'react';
import { Brand } from '../../types';

interface BrandLogoProps {
  brand: Pick<Brand, 'name' | 'logo' | 'logoImage'>;
  className: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ brand, className }) => (
  <span className={`flex shrink-0 items-center justify-center ${className}`}>
    {brand.logoImage ? (
      <img
        src={brand.logoImage}
        alt={`${brand.name} logo`}
        className="h-full w-full object-contain"
      />
    ) : (
      <span aria-hidden="true">{brand.logo}</span>
    )}
  </span>
);
