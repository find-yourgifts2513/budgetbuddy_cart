import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from '../components/common/ProductImage.jsx';

export default function CartPage() {
  const { cartItems, totalAmount, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p className="mt-6">Your cart is empty.</p>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {cartItems.map(item => (
              <div
                key={item.id || item.productId}
                className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl"
              >
                <ProductImage product={item} alt="" className="w-20 h-20 object-contain" />
                <div className="flex-1">
                  <p className="font-bold">{item.title}</p>
                  <p>₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={e => updateQuantity(item.id || item.productId, Number(e.target.value))}
                  className="w-20 border rounded p-2"
                />
                <button
                  onClick={() => removeFromCart(item.id || item.productId)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 text-xl font-bold">
            Total: ₹{totalAmount.toLocaleString('en-IN')}
          </div>
          <Link
            to="/checkout"
            className="inline-block mt-4 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold"
          >
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
}
