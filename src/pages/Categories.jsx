import React, { useEffect, useState, useRef } from "react";
import CategoryCard from "../components/common/CategoryCard";
import CategoryShimmerCard from "../components/common/CategoryShimmerCard";
import { getProducts, getCategories } from "../api/productApi";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loaderRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const [categoryData, products] = await Promise.all([
        getCategories(),
        getProducts(),
      ]);

      const formattedCategories = categoryData.map((category) => {
        const categoryProducts = products.filter(
          (product) => product.category === category.slug
        );

        return {
          id: category.slug,
          name: category.name,
          slug: category.slug,
          image:
            categoryProducts.length > 0
              ? categoryProducts[0].thumbnail
              : "",
          itemCount: categoryProducts.length,
        };
      });

      setCategories(formattedCategories);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Filter categories based on search input
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Infinite Scroll
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (
          entry.isIntersecting &&
          visibleCount < filteredCategories.length &&
          !loadingMore
        ) {
          setLoadingMore(true);

          await new Promise((resolve) =>
            setTimeout(resolve, 500)
          );

          setVisibleCount((prev) =>
            Math.min(prev + 8, filteredCategories.length)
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
  }, [loading, loadingMore, visibleCount, filteredCategories]);

  const isTyping = searchQuery.trim() !== "";

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
          <div className="h-8 sm:h-10 w-56 bg-gray-200 dark:bg-slate-800 animate-pulse rounded-lg" />
          <div className="w-full sm:w-72 h-10 bg-gray-200 dark:bg-slate-800 animate-pulse rounded-lg" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <CategoryShimmerCard key={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 transition-colors duration-300">
      {/* Header Container */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
          Shop by Categories
        </h1>

        {/* Search Input */}
        <div className="w-full sm:w-72 lg:w-80">
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(8);
            }}
            className={`w-full px-4 py-2.5 text-sm sm:text-base border rounded-xl outline-none transition-all duration-200 bg-white text-slate-900 dark:bg-slate-900 dark:text-white ${
              isTyping
                ? "border-blue-600 dark:border-blue-500 shadow-[0_0_12px_rgba(37,99,235,0.35)] dark:shadow-[0_0_12px_rgba(59,130,246,0.35)]"
                : "border-gray-300 dark:border-slate-700 focus:border-blue-600 dark:focus:border-blue-500 focus:shadow-[0_0_12px_rgba(37,99,235,0.25)] dark:focus:shadow-[0_0_12px_rgba(59,130,246,0.25)]"
            }`}
          />
        </div>
      </div>

      {/* Grid Display */}
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredCategories
            .slice(0, visibleCount)
            .map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                image={category.image}
                itemCount={category.itemCount}
                onExplore={() => navigate(`/category/${category.slug}`)}
              />
            ))}

          {loadingMore &&
            Array.from({ length: 4 }).map((_, index) => (
              <CategoryShimmerCard key={`loading-${index}`} />
            ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-800 my-6">
          <p className="text-gray-500 dark:text-slate-400 text-sm sm:text-base">
            No categories found matching <span className="font-semibold text-slate-800 dark:text-slate-200">"{searchQuery}"</span>
          </p>
        </div>
      )}

      {visibleCount < filteredCategories.length && (
        <div ref={loaderRef} className="h-10 my-4" />
      )}
    </div>
  );
}