import React, { useEffect, useState } from 'react';

const placeholderImage = '/product-placeholder.svg';

const ProductImage = ({ product, alt, className, loading = 'lazy' }) => {
  const [imageSrc, setImageSrc] = useState(product.image);

  useEffect(() => {
    setImageSrc(product.image);
  }, [product.image]);

  const handleError = () => {
    if (imageSrc !== placeholderImage) {
      setImageSrc(placeholderImage);
    }
  };

  return (
    <img
      src={imageSrc}
      alt={alt ?? product.title}
      className={className}
      loading={loading}
      onError={handleError}
    />
  );
};

export default ProductImage;
