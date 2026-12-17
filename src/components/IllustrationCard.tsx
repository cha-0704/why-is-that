import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface IllustrationCardProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  imgClassName?: string;
}

export function IllustrationCard({
  src,
  alt,
  fallbackLabel,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: IllustrationCardProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF3F7] via-[#F7F3FF] to-[#EEF9F3] text-[#6D5F70] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center mb-3 text-[#E06D94]">
          <Sparkles className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-display text-base text-[#382D3B]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#FFF9F2] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
