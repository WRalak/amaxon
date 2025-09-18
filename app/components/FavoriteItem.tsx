"use client";

import { useDispatch } from 'react-redux';
import { removeFromFavorites } from '../../redux/slices/favoriteSlice';
import { Product } from '../../types';
import Link from 'next/link';

interface FavoriteItemProps {
  item: Product;
}

export default function FavoriteItem({ item }: FavoriteItemProps) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center border-b py-4">
      <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
      <div className="flex-1 ml-4">
        <Link href={`/products/${item.id}`}>
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-gray-600">${item.price}</p>
        </Link>
      </div>
      <button
        onClick={() => dispatch(removeFromFavorites(item.id))}
        className="text-red-500 hover:text-red-700"
      >
        Remove
      </button>
    </div>
  );
}