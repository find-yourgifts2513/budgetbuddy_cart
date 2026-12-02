import React, { useEffect, useState } from 'react';
import { initialMockProducts } from '../../services/mockData.js';

const placeholderImage = '/product-placeholder.svg';

const ProductImage = ({ product, alt, className, loading = 'lazy' }) => {
  const [imageSrc, setImageSrc] = useState(product.image);
  const fallbackImage = initialMockProducts.find(
    item => item.category.toLowerCase() === product.category?.toLowerCase()
      && item.image.startsWith('https://images.unsplash.com/')
      && item.image !== product.image
  )?.image;

  useEffect(() => {
    setImageSrc(product.image);
  }, [product.image]);

  const handleError = () => {
    if (fallbackImage && imageSrc !== fallbackImage) {
      setImageSrc(fallbackImage);
    } else if (imageSrc !== placeholderImage) {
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
