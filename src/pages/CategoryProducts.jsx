import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import ShimmerCard from "../components/common/ShimmerCard";
import { getProducts } from "../api/productApi";

export default function CategoryProducts() {
  const { categoryName } = useParams();

  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const loaderRef = useRef(null);

  useEffect(() => {
    fetchProducts();
  }, [categoryName]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      const filteredProducts = data.filter(
        (product) => product.category === categoryName
      );

      setProducts(filteredProducts);
      setVisibleCount(Math.min(4, filteredProducts.length));
    } catch (err) {
      console.log(err);
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (
          entry.isIntersecting &&
          visibleCount < products.length &&
          !loadingMore
        ) {
          setLoadingMore(true);

          await new Promise((resolve) =>
            setTimeout(resolve, 500)
          );

          setVisibleCount((prev) =>
            Math.min(prev + 4, products.length)
          );

          setLoadingMore(false);
        }
      },
      {
        threshold: 0.5,
      }
    );

    const currentLoader = loaderRef.current;

    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [loading, loadingMore, visibleCount, products]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 transition-colors duration-300">
        {/* Shimmer Header */}
        <div className="mb-6 sm:mb-8 space-y-2">
          <div className="h-4 w-32 bg-gray-200 dark:bg-slate-800 animate-pulse rounded-md" />
          <div className="h-8 sm:h-10 w-64 bg-gray-200 dark:bg-slate-800 animate-pulse rounded-lg" />
          <div className="h-4 w-28 bg-gray-200 dark:bg-slate-800 animate-pulse rounded-md" />
        </div>

        {/* Shimmer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 justify-items-center">
          {Array.from({ length: 4 }).map((_, index) => (
            <ShimmerCard key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-xl sm:text-2xl font-semibold text-red-500 dark:text-red-400">
          {error}
        </h1>
        <button
          onClick={fetchProducts}
          className="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition text-sm cursor-pointer"
        >
          Try Again
        </button>
      </div>
    );
  }

  const formattedCategoryTitle = categoryName
    ? categoryName
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : "Category";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 transition-colors duration-300">
      
      {/* Header & Breadcrumb */}
      <div className="mb-6 sm:mb-8">
        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 mb-3 transition-colors"
        >
          <span>←</span> Back to Categories
        </Link>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
          {formattedCategoryTitle}
        </h1>

        <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 mt-1">
          {products.length} {products.length === 1 ? "Product" : "Products"} Available
        </p>
      </div>

      {/* Product Display Grid */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800 rounded-2xl my-4">
          <div className="w-16 h-16 mb-4 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            No Products Found
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 mt-1 max-w-sm">
            We couldn't find any products in the "{formattedCategoryTitle}" category at the moment.
          </p>
          <Link
            to="/categories"
            className="mt-6 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium text-sm transition shadow-sm active:scale-95"
          >
            Browse Other Categories
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 justify-items-center">
            {products.slice(0, visibleCount).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

            {loadingMore &&
              Array.from({ length: 4 }).map((_, index) => (
                <ShimmerCard key={`loading-${index}`} />
              ))}
          </div>

          {visibleCount < products.length && (
            <div ref={loaderRef} className="h-10 my-4" />
          )}
        </>
      )}
    </div>
  );
}