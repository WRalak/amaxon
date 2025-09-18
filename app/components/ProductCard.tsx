"use client";

import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import { addToFavorites, removeFromFavorites } from '../../redux/slices/favoriteSlice';
import { Product } from '../../types';
import Link from 'next/link';
import { RootState } from '../../redux/store';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <Link href={`/products/${product.id}`}>
        <img src={product.image} alt={product.title} className="w-full h-48 object-contain" />
        <h3 className="text-lg font-semibold mt-2">{product.title}</h3>
        <p className="text-gray-600">${product.price}</p>
      </Link>
      <div className="mt-4 flex justify-between">
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500"
        >
          Add to Cart
        </button>
        <button
          onClick={() =>
            isFavorite
              ? dispatch(removeFromFavorites(product.id))
              : dispatch(addToFavorites(product))
          }
          className={`px-4 py-2 rounded ${isFavorite ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
        >
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
      </div>
    </div>
  );
}