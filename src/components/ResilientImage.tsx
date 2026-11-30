import React, { useEffect, useState } from 'react';
import { Film } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  onError,
  ...rest
}) => {
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Cinema preview'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#181A20] via-[#12141a] to-[#101114] text-[#9499A6] p-4 text-center ${className}`}
      >
        <Film className="w-6 h-6 text-[#C2A878]/80 mb-2" />
        <span className="text-xs font-semibold text-[#EAECEF]/80 line-clamp-1">
          {fallbackLabel || alt || 'CINE V 특별관'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        setHasError(true);
        if (onError) onError(e);
      }}
      {...rest}
    />
  );
};
