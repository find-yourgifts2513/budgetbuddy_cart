import React from 'react';
import { useWishlist } from '../context/WishlistContext.jsx';
import ProductImage from '../components/common/ProductImage.jsx';

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">Wishlist</h1>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlistItems.map(item => (
          <div key={item.id} className="bg-white dark:bg-slate-900 p-5 rounded-xl">
            <ProductImage product={item} className="h-48 w-full object-contain" />
            <p className="mt-3 font-bold">{item.title}</p>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => moveToCart(item)}
                className="px-3 py-2 bg-brand-600 text-white rounded"
              >
                Move to cart
              </button>
              <button onClick={() => removeFromWishlist(item.id)} className="text-red-500">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
