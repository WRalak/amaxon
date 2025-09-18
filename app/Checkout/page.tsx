"use client";

import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import ProtectedRoute from '../components/ProtectedRoute';

export default function Checkout() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between border-b py-4">
                  <span>{item.title}</span>
                  <span>
                    ${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-xl font-semibold">Total: ${total.toFixed(2)}</p>
              <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}