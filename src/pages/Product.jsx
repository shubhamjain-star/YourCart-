import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import ProductCard from "../components/common/ProductCard";
import ShimmerCard from "../components/common/ShimmerCard";
import { getProducts } from "../api/productApi";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const loaderRef = useRef(null);
  const isMounted = useRef(true);

  // Initial Fetch
  useEffect(() => {
    isMounted.current = true;
    fetchProducts();

    return () => {
      isMounted.current = false;
    };
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      if (isMounted.current) {
        setProducts(data || []);
      }
    } catch (err) {
      if (isMounted.current) {
        setError("Failed to fetch products");
      }
      console.error(err);
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  };

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Memoize filtered products for rendering performance
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title?.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  // Reset pagination when debounced query updates
  useEffect(() => {
    setVisibleCount(8);
  }, [debouncedSearch]);

  // Handle Infinite Scroll Load
  const loadMoreItems = useCallback(async () => {
    if (loadingMore || visibleCount >= filteredProducts.length) return;

    setLoadingMore(true);

    // Artificial delay for smooth shimmer effect
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (isMounted.current) {
      setVisibleCount((prev) => Math.min(prev + 8, filteredProducts.length));
      setLoadingMore(false);
    }
  }, [loadingMore, visibleCount, filteredProducts.length]);

  // Intersection Observer for Infinite Scroll
  useEffect(() => {
    if (loading || visibleCount >= filteredProducts.length) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMoreItems();
        }
      },
      { threshold: 0.5 }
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
  }, [loading, visibleCount, filteredProducts.length, loadMoreItems]);

  const isTyping = searchQuery.trim() !== "";

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-8 transition-colors duration-300">
        <div className="flex flex-wrap items-center gap-4 mb-10">
          <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
            Shop by Products
          </h1>
          <div className="w-64 h-10 bg-gray-200 dark:bg-slate-800 animate-pulse rounded-lg" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
          {Array.from({ length: 8 }).map((_, index) => (
            <ShimmerCard key={`skeleton-${index}`} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-16 text-center">
        <h1 className="text-xl font-medium text-red-500 dark:text-red-400 mb-4">
          {error}
        </h1>
        <button
          onClick={fetchProducts}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-8 transition-colors duration-300">
      {/* Header Container */}
      <div className="flex flex-wrap items-center gap-4 mb-10">
        <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
          Shop by Products
        </h1>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-64 px-4 py-2 border-2 rounded-lg outline-none transition-all duration-200 bg-white text-slate-900 dark:bg-slate-900 dark:text-white ${
            isTyping
              ? "border-blue-600 dark:border-blue-500 shadow-[0_0_12px_rgba(37,99,235,0.35)] dark:shadow-[0_0_12px_rgba(59,130,246,0.35)]"
              : "border-slate-300 dark:border-slate-700 focus:border-blue-600 dark:focus:border-blue-500 focus:shadow-[0_0_12px_rgba(37,99,235,0.25)] dark:focus:shadow-[0_0_12px_rgba(59,130,246,0.25)]"
          }`}
        />
      </div>

      {/* Grid Display */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
          {filteredProducts.slice(0, visibleCount).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Bottom shimmer while loading next batch */}
          {loadingMore &&
            Array.from({ length: 4 }).map((_, index) => (
              <ShimmerCard key={`loading-more-${index}`} />
            ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-slate-400 text-center py-10">
          No products found matching "{debouncedSearch}"
        </p>
      )}

      {/* Observer Target Anchor */}
      {visibleCount < filteredProducts.length && (
        <div ref={loaderRef} className="h-12 w-full my-4" />
      )}
    </div>
  );
}