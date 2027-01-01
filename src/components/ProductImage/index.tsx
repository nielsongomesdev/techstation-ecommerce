import { useState } from "react";
import { MdOutlineImageNotSupported } from "react-icons/md";

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export const ProductImage = ({ src, alt, className = "", loading = "lazy" }: ProductImageProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`Imagem indisponível: ${alt}`}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-alt text-text-tertiary ${className}`}
      >
        <MdOutlineImageNotSupported className="h-8 w-8" aria-hidden="true" />
        <span className="text-xs">Imagem indisponível</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
};
