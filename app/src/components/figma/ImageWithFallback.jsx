import { useState } from 'react';

export function ImageWithFallback({ src, alt = '', className = '', fallback, ...props }) {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  if (hasError) {
    return fallback || (
      <div className={`bg-muted flex items-center justify-center ${className}`} {...props}>
        <span className="text-muted-foreground text-sm">Sem imagem</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  );
}