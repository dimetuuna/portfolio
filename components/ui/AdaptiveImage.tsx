'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { withBasePath } from '@/lib/basePath';

type AdaptiveImageProps = ImageProps & {
  fallback: React.ReactNode;
};

export function AdaptiveImage({ fallback, onError, alt, ...props }: AdaptiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  const src = typeof props.src === 'string' ? withBasePath(props.src) : props.src;

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      onError={(event) => {
        onError?.(event);
        setFailed(true);
      }}
    />
  );
}
