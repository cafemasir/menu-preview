import { useState } from 'react';

interface ItemImageProps {
  src: string;
  alt: string;
  emoji: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * تصویر آیتم با حالت جایگزین:
 * اگر تصویر لود نشد، گرادیان + ایموجی نمایش داده می‌شود (هیچ‌وقت عکس شکسته نداریم).
 */
export function ItemImage({
  src,
  alt,
  emoji,
  className,
  loading = 'lazy',
}: ItemImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || failedSrc === src) {
    return (
      <div className={`img-fallback ${className ?? ''}`} role="img" aria-label={alt}>
        {emoji}
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={`${src.replace(/\.webp$/, '-384.webp')} 384w, ${src} 640w`}
      sizes="(max-width: 600px) calc(100vw - 32px), 460px"
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority="low"
      onError={() => setFailedSrc(src)}
    />
  );
}
