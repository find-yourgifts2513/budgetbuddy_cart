import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useBudget } from '../context/BudgetContext.jsx';

export default function CheckoutPage() {
  const { cartItems, totalAmount, totalSavings, clearCart } = useCart();
  const { registerOrderSpend } = useBudget();
  const navigate = useNavigate();
  const [address, setAddress] = useState('Flat 304, Green Glen Layout, Bengaluru');
  const placeOrder = () => { registerOrderSpend(totalAmount, totalSavings, cartItems); clearCart(); navigate('/order-confirmation'); };
  return <div className="max-w-3xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">Checkout</h1><label className="block mt-6 font-bold">Delivery address<textarea value={address} onChange={e => setAddress(e.target.value)} className="mt-2 w-full border rounded-xl p-3" /></label><div className="mt-6 p-5 rounded-xl bg-white dark:bg-slate-900"><p className="text-xl font-bold">Total: ₹{totalAmount.toLocaleString('en-IN')}</p><button onClick={placeOrder} disabled={!cartItems.length} className="mt-4 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold disabled:opacity-50">Place Order</button></div></div>;
}
