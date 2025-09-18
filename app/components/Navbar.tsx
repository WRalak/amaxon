"use client";

import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import { logout } from '../../redux/slices/authSlice';
import Link from 'next/link';
import { debounce } from '../../utils/debounce';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = debounce((query: string) => {
    if (query) {
      router.push(`/?search=${query}`);
    }
  }, 500);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    handleSearch(e.target.value);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/30 backdrop-blur-md border-b border-gray-200 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              MyStore
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleInputChange}
              className="px-4 py-2 rounded-full bg-gray-100 focus:outline-none"
            />
            <Link href="/Cart" className="relative">
              <span className="text-gray-900">Cart</span>
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full px-2 text-xs">
                  {cartItems.length}
                </span>
              )}
            </Link>
            <Link href="/Favorites" className="text-gray-900">
              Favorites
            </Link>
            {isAuthenticated ? (
              <>
                <span className="text-gray-900">Hi, {user?.username}</span>
                <button
                  onClick={() => dispatch(logout())}
                  className="text-gray-900 hover:text-red-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/Login" className="text-gray-900">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}