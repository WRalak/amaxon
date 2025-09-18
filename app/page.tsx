"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './components/ProductCard';
import { Product } from '../types';
import { useSearchParams } from 'next/navigation';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const searchParams = useSearchParams();
  const search = searchParams.get('search');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        let filteredProducts = response.data;
        if (search) {
          filteredProducts = response.data.filter((product: Product) =>
            product.title.toLowerCase().includes(search.toLowerCase())
          );
        }
        setProducts(filteredProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}