"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addToCart } from "../../../redux/slices/cartSlice";
import {
  addToFavorites,
  removeFromFavorites,
} from "../../../redux/slices/favoriteSlice";
import { Product } from "../../../types";
import { RootState } from "../../../redux/store";

export default function ProductDetailPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const isFavorite = product ? favorites.some((item) => item.id === product.id) : false;

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
          setProduct(response.data);
        } catch (error) {
          console.error("Error fetching product:", error);
        }
      };
      fetchProduct();
    }
  }, [id]);

  if (!product) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-lg text-gray-500 animate-pulse">Loading product...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={product.image}
          alt={product.title}
          className="w-full md:w-1/2 h-96 object-contain rounded-lg shadow"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-600 mt-4">{product.description}</p>
          <p className="text-2xl font-semibold mt-4">${product.price}</p>

          <div className="mt-6 space-x-4">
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
              className={`px-4 py-2 rounded ${
                isFavorite ? "bg-red-500 text-white" : "bg-gray-200"
              }`}
            >
              {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
