import { useState } from "react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  eager = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#17151B] via-[#0D0C0F] to-[#1D1810] border border-[#D4AF37]/20 p-6 text-center ${className}`}
      >
        <div className="space-y-2">
          <div className="mx-auto h-px w-10 bg-[#D4AF37]/60" />
          <p className="font-serif text-lg tracking-wide text-[#D4AF37]">
            {fallbackLabel ?? "MITROX Business Dubai"}
          </p>
          <div className="mx-auto h-px w-10 bg-[#D4AF37]/60" />
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
