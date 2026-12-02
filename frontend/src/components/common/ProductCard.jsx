import React, { useEffect, useState } from 'react';
import { Star, ShoppingCart, Heart, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { useBudget } from '../../context/BudgetContext.jsx';
import { initialMockProducts } from '../../services/mockData.js';

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { remainingBudget } = useBudget();

  const fallbackImage = initialMockProducts.find(
    item => item.category.toLowerCase() === product.category?.toLowerCase()
      && item.image.startsWith('https://images.unsplash.com/')
      && item.image !== product.image
  )?.image;
  const placeholderImage = '/product-placeholder.svg';
  const [imageSrc, setImageSrc] = useState(product.image);

  useEffect(() => {
    setImageSrc(product.image);
  }, [product.image]);

  const isFavorited = isInWishlist(product.id);
  const inCart = cartItems.find(i => (i.id || i.productId) === product.id);
  const fitsInBudget = product.price <= remainingBudget;

  return (
    <div className="group relative rounded-3xl glass-panel overflow-hidden flex flex-col hover:shadow-xl hover:border-brand-500/40 transition-all duration-300">
      {/* Top Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        {product.isBestValue && (
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow-md">
            <Sparkles className="w-3 h-3" />
            Best Value
          </span>
        )}
        {product.savingsPercentage > 0 && (
          <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold shadow-sm">
            {product.savingsPercentage}% OFF
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product)}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
          isFavorited
            ? 'bg-rose-500 text-white shadow-md'
            : 'bg-white/80 dark:bg-slate-900/80 text-slate-400 hover:text-rose-500 shadow-xs'
        }`}
        title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
      </button>

      {/* Image Container */}
      <Link
        to={`/products/${product.id}`}
        className="relative pt-[85%] w-full bg-white dark:bg-slate-800/40 p-6 flex items-center justify-center overflow-hidden block"
      >
        <img
          src={imageSrc}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={() => {
            if (fallbackImage && imageSrc !== fallbackImage) {
              setImageSrc(fallbackImage);
            } else if (imageSrc !== placeholderImage) {
              setImageSrc(placeholderImage);
            }
          }}
        />
      </Link>

      {/* Details Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Budget Indicator */}
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
              {product.category}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full font-medium text-[10px] ${
                fitsInBudget
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {fitsInBudget ? '✓ In Budget' : 'Exceeds Balance'}
            </span>
          </div>

          {/* Title */}
          <Link to={`/products/${product.id}`}>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm line-clamp-2 hover:text-brand-600 dark:hover:text-brand-400 transition" title={product.title}>
              {product.title}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 ml-1">
                {product.rating?.rate || 4.2}
              </span>
            </div>
            <span className="text-[11px] text-slate-400">
              ({product.rating?.count || 100})
            </span>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.mrp && product.mrp > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <p className="text-[10px] text-brand-600 dark:text-brand-400 font-medium">
              Save ₹{(product.mrp - product.price).toLocaleString('en-IN')}
            </p>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className={`p-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
              inCart
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm hover:shadow-md'
            }`}
            title="Add to Shopping Cart"
          >
            {inCart ? (
              <>
                <Check className="w-4 h-4" />
                <span className="text-xs font-semibold">{inCart.quantity}</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
