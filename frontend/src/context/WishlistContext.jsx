import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api.js';
import { initialMockProducts } from '../services/mockData.js';
import { useCart } from './CartContext.jsx';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { addToCart } = useCart();

  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('budgetbuddy_wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    // Pre-populate with 2 items for rich demo
    return [
      initialMockProducts.find(p => p.id === 7),
      initialMockProducts.find(p => p.id === 13)
    ].filter(Boolean);
  });

  useEffect(() => {
    localStorage.setItem('budgetbuddy_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const isInWishlist = (productId) => {
    return wishlistItems.some(i => (i.id || i.productId) === productId);
  };

  const addToWishlist = async (product) => {
    const prodId = product.id || product.productId;
    if (isInWishlist(prodId)) return;

    setWishlistItems(prev => [...prev, product]);

    try {
      await api.post('/wishlist', { productId: prodId });
    } catch (err) {
      // Offline fallback
    }
  };

  const removeFromWishlist = async (productId) => {
    setWishlistItems(prev => prev.filter(i => (i.id || i.productId) !== productId));

    try {
      await api.delete(`/wishlist/${productId}`);
    } catch (err) {
      // Offline fallback
    }
  };

  const toggleWishlist = (product) => {
    const prodId = product.id || product.productId;
    if (isInWishlist(prodId)) {
      removeFromWishlist(prodId);
    } else {
      addToWishlist(product);
    }
  };

  const moveToCart = (product) => {
    const prodId = product.id || product.productId;
    removeFromWishlist(prodId);
    addToCart(product, 1);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        moveToCart
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
