'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

type AdaptiveImageProps = ImageProps & {
  fallback: React.ReactNode;
};

export function AdaptiveImage({ fallback, onError, alt, ...props }: AdaptiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  return (
    <Image
      {...props}
      alt={alt}
      onError={(event) => {
        onError?.(event);
        setFailed(true);
      }}
    />
  );
}
