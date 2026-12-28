import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
}

export function getResponsiveImageSources(jpgPath: string) {
  if (!jpgPath.endsWith('.jpg')) {
    return null;
  }
  const base = jpgPath.slice(0, -4);
  return {
    avifSrcSet: `${base}-640w.avif 640w, ${base}-1280w.avif 1280w`,
    webpSrcSet: `${base}-640w.webp 640w, ${base}-1280w.webp 1280w`,
    fallbackJpg: jpgPath,
  };
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
  caption,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px',
}) => {
  const [hasError, setHasError] = useState(false);
  const sources = getResponsiveImageSources(src);

  return (
    <figure className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!hasError ? (
        <picture className="block w-full h-full">
          {sources && (
            <>
              <source type="image/avif" srcSet={sources.avifSrcSet} sizes={sizes} />
              <source type="image/webp" srcSet={sources.webpSrcSet} sizes={sizes} />
            </>
          )}
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setHasError(true)}
            className={imgClassName}
          />
        </picture>
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1F3A] via-[#132E54] to-[#1C4073] text-white">
          <GraduationCap className="w-10 h-10 text-[#D8B44A] mb-3" strokeWidth={1.5} />
          <p className="font-serif text-base font-medium text-white/95 max-w-xs">
            {fallbackTitle || alt}
          </p>
          <p className="text-xs text-slate-300 mt-1">North East University Bangladesh</p>
        </div>
      )}
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-slate-500 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
