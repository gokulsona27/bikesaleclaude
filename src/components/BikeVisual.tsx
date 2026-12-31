import { useState } from 'react';
import { Bike } from '../types';
import { STUDIO_PHOTOS } from '../data/assets';
import { BikeIllustration } from './BikeIllustration';

interface BikeVisualProps {
  bike: Bike;
  colorHex?: string;
  secondaryHex?: string;
  preferPhoto?: boolean;
  variant?: 'studio' | 'blueprint' | 'dimensions';
  className?: string;
}

export function BikeVisual({
  bike,
  colorHex,
  secondaryHex,
  preferPhoto = true,
  variant = 'studio',
  className = '',
}: BikeVisualProps) {
  const [imgError, setImgError] = useState(false);

  const photoSrc =
    preferPhoto && variant === 'studio' && bike.studioPhotoKey && !imgError
      ? STUDIO_PHOTOS[bike.studioPhotoKey]
      : null;

  if (photoSrc) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#D3D7DC] dark:bg-[#1A1E26] ${className}`}>
        <img
          src={photoSrc}
          alt={`${bike.brand} ${bike.name} ${bike.category} motorcycle studio side view`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <BikeIllustration
      bike={bike}
      colorHex={colorHex}
      secondaryHex={secondaryHex}
      variant={variant}
      className={className}
    />
  );
}
