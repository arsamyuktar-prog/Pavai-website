import { useState } from "react";
import { Package } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ProductImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  fallbackLabel,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#f4f7f6] text-[#115e59] p-6 text-center">
        <Package className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="text-sm font-medium text-[#1f2937]">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
