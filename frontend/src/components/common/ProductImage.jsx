import React, { useEffect, useState } from 'react';
import { initialMockProducts } from '../../services/mockData.js';

const placeholderImage = '/product-placeholder.svg';
const footwearPattern = /\b(shoes?|sneakers?|footwear|trainers?)\b/i;

const ProductImage = ({ product, alt, className, loading = 'lazy' }) => {
  const [imageSrc, setImageSrc] = useState(product.image);
  const isFootwear = footwearPattern.test(
    `${product.title} ${(product.aiTags || []).join(' ')}`
  );
  const fallbackImages = [...new Set(
    initialMockProducts
      .filter(item => item.category.toLowerCase() === product.category?.toLowerCase()
        && item.image.startsWith('https://images.unsplash.com/')
        && item.image !== product.image
        && (!isFootwear || footwearPattern.test(
          `${item.title} ${(item.aiTags || []).join(' ')}`
        )))
      .map(item => item.image)
  )];
  const fallbackIndex = fallbackImages.length
    ? Math.abs(Number(product.id) || 0) % fallbackImages.length
    : -1;
  const fallbackImage = fallbackImages[fallbackIndex];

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
