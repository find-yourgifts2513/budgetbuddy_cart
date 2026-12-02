import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { initialMockProducts } from '../services/mockData.js';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from '../components/common/ProductImage.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = initialMockProducts.find(item => String(item.id) === id) || initialMockProducts[0];
  const { addToCart } = useCart();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/products" className="text-brand-600">← Back to products</Link>
      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <ProductImage
          product={product}
          className="w-full h-96 object-contain rounded-2xl bg-white p-6"
        />
        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <p className="mt-6 text-3xl font-black">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
          <button
            onClick={() => addToCart(product)}
            className="mt-6 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
