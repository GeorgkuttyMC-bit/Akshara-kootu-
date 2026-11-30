import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface StorybookIllustrationProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  aspectClass?: string;
}

export function StorybookIllustration({
  src,
  alt,
  title,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: StorybookIllustrationProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} w-full rounded-2xl bg-[#EEF5EF] border border-[#DCE6DC] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-10 h-10 text-[#15803D] mb-2" strokeWidth={1.75} />
        <p className="text-base font-semibold text-[#1C241E]">{title || alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-2xl bg-[#F2F4EF] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover block"
      />
    </div>
  );
}
