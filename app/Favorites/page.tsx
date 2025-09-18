"use client";

import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import FavoriteItem from '../components/FavoriteItem';
import ProtectedRoute from '../components/ProtectedRoute';

export default function Favorites() {
  const favoriteItems = useSelector((state: RootState) => state.favorites.items);

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <h1 className="text-3xl font-bold mb-6">Favorites</h1>
        {favoriteItems.length === 0 ? (
          <p>Your favorites list is empty.</p>
        ) : (
          <div className="space-y-4">
            {favoriteItems.map((item) => (
              <FavoriteItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}