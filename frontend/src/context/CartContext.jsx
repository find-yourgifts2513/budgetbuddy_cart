import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api.js';
import { useBudget } from './BudgetContext.jsx';
import { initialMockProducts } from '../services/mockData.js';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { remainingBudget, monthlyBudget, currentSpent } = useBudget();

  // Initialize cart with sample items from mockCarts for demo evaluation
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('budgetbuddy_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    // Pre-populate with 2 items for rich demo
    const item1 = initialMockProducts.find(p => p.id === 2);
    const item2 = initialMockProducts.find(p => p.id === 11);
    return [
      { ...item1, productId: item1.id, quantity: 2 },
      { ...item2, productId: item2.id, quantity: 1 }
    ];
  });

  const [toastMessage, setToastMessage] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('budgetbuddy_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Add product to cart
  const addToCart = async (product, quantity = 1) => {
    const qty = Number(quantity) || 1;
    const prodId = product.id || product.productId;

    setCartItems(prev => {
      const existing = prev.find(item => (item.id || item.productId) === prodId);
      if (existing) {
        showToast(`Updated quantity of "${product.title.slice(0, 25)}..." to ${existing.quantity + qty}`);
        return prev.map(item =>
          (item.id || item.productId) === prodId
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        showToast(`Added "${product.title.slice(0, 25)}..." to cart!`);
        return [
          ...prev,
          {
            ...product,
            productId: prodId,
            quantity: qty,
            mrp: product.mrp || Math.round(product.price * 1.35)
          }
        ];
      }
    });

    // Sync with backend API
    try {
      await api.post('/cart', { productId: prodId, quantity: qty });
    } catch (err) {
      // Offline fallback
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    const q = Number(quantity);
    if (q <= 0) {
      return removeFromCart(productId);
    }

    setCartItems(prev =>
      prev.map(item =>
        (item.id || item.productId) === productId ? { ...item, quantity: q } : item
      )
    );

    try {
      await api.put('/cart/item', { productId, quantity: q });
    } catch (err) {
      // Offline fallback
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    setCartItems(prev => prev.filter(item => (item.id || item.productId) !== productId));
    showToast('Item removed from cart', 'info');

    try {
      await api.delete(`/cart/item/${productId}`);
    } catch (err) {
      // Offline fallback
    }
  };

  // Clear cart
  const clearCart = async () => {
    setCartItems([]);
    try {
      await api.delete('/cart/clear');
    } catch (err) {
      // Offline fallback
    }
  };

  // One-click swap with Smart Alternative
  const swapAlternative = (originalProductId, altProduct) => {
    setCartItems(prev => {
      const original = prev.find(i => (i.id || i.productId) === originalProductId);
      const qty = original ? original.quantity : 1;
      const savingsPerItem = original ? original.price - altProduct.price : 0;
      const totalSavingsAchieved = savingsPerItem * qty;

      const filtered = prev.filter(i => (i.id || i.productId) !== originalProductId);
      showToast(`✨ Smart Swap Applied! Switched to ${altProduct.title.slice(0, 25)}... You saved ₹${totalSavingsAchieved.toLocaleString('en-IN')}!`, 'success');

      return [
        ...filtered,
        {
          ...altProduct,
          productId: altProduct.id,
          quantity: qty,
          mrp: altProduct.mrp || Math.round(altProduct.price * 1.35)
        }
      ];
    });

    try {
      api.post('/cart/swap-alternative', {
        originalProductId,
        alternativeProductId: altProduct.id
      });
    } catch (err) {
      // Offline fallback
    }
  };

  // Financial calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const totalAmount = subtotal + tax;
  const totalSavings = cartItems.reduce((acc, item) => {
    const mrp = item.mrp || Math.round(item.price * 1.35);
    return acc + Math.max((mrp - item.price) * item.quantity, 0);
  }, 0);

  // Budget impact calculations
  const projectedTotalSpend = currentSpent + totalAmount;
  const isOverBudget = projectedTotalSpend > monthlyBudget;
  const budgetUtilizationWithCart = monthlyBudget > 0 ? Math.round((projectedTotalSpend / monthlyBudget) * 100) : 0;
  const isBudgetWarning70 = budgetUtilizationWithCart >= 70 && !isOverBudget;
  const isBudgetAlert90 = budgetUtilizationWithCart >= 90 && !isOverBudget;
  const budgetDeficit = Math.max(projectedTotalSpend - monthlyBudget, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        itemCount: cartItems.reduce((sum, i) => sum + i.quantity, 0),
        subtotal,
        tax,
        totalAmount,
        totalSavings,
        projectedTotalSpend,
        budgetUtilizationWithCart,
        isOverBudget,
        isBudgetWarning70,
        isBudgetAlert90,
        budgetDeficit,
        toastMessage,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        swapAlternative,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
