import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFEFEF] to-[#DCDCE0] dark:from-[#252529] dark:to-[#1E1E22] text-[#555555] dark:text-[#B8B8C0] p-3 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[24px] text-[#D71920] mb-1" aria-hidden="true">
          newspaper
        </span>
        {fallbackLabel && (
          <span className="text-[11px] font-bold line-clamp-2">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
