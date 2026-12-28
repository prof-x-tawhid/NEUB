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
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
  caption,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={imgClassName}
        />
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
