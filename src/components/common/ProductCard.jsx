import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../../slices/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../slices/wishlistSlice";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  return (
    <div className="w-full max-w-sm sm:max-w-xs rounded-2xl overflow-hidden shadow-md bg-white border border-gray-200 hover:shadow-2xl hover:shadow-gray-400/30 dark:bg-[#111827] dark:border-gray-800 dark:hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">

      {/* Product Image */}
      <div className="bg-gray-50 dark:bg-gray-100 h-40 sm:h-48 flex items-center justify-center p-3 sm:p-4 border-b border-gray-200 dark:border-gray-800 shrink-0">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Content */}
      <div className="p-3.5 sm:p-4 bg-gray-100 dark:bg-[#1F2937] flex flex-col flex-1 justify-between">

        <div>
          {/* Category */}
          <span className="text-[11px] sm:text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold tracking-wider">
            {product.category}
          </span>

          {/* Product Name */}
          <h2 className="text-slate-900 dark:text-white font-semibold text-base sm:text-lg mt-0.5 line-clamp-2 leading-tight">
            {product.title}
          </h2>

          {/* Brand */}
          {product.brand && (
            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
              {product.brand}
            </p>
          )}

          {/* Rating */}
          <p className="text-amber-500 dark:text-yellow-400 font-medium text-xs sm:text-sm mt-1.5">
            ⭐ {product.rating}
          </p>

          {/* Price */}
          <p className="text-slate-900 dark:text-white font-bold text-xl sm:text-2xl mt-2">
            ${product.price}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-4 pt-2 space-y-2.5">

          <button
            onClick={() => navigate(`/product/${product.id}`)}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm py-2 sm:py-2.5 rounded-lg transition-all duration-200 shadow-sm cursor-pointer"
          >
            View details
          </button>

          <div className="flex gap-2">

            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate("/login", {
                    state: { from: `/product/${product.id}` },
                  });
                  return;
                }

                dispatch(addToCart(product));
              }}
              className="flex-1 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black font-semibold text-xs sm:text-sm py-2 sm:py-2.5 rounded-lg transition-all duration-200 shadow-sm cursor-pointer"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate("/login", {
                    state: { from: `/product/${product.id}` },
                  });
                  return;
                }

                if (isWishlisted) {
                  dispatch(removeFromWishlist(product.id));
                } else {
                  dispatch(addToWishlist(product));
                }
              }}
              className="bg-gray-200 hover:bg-gray-300 dark:bg-blue-600 dark:hover:bg-blue-700 active:scale-[0.95] w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg transition-all duration-200 shrink-0 cursor-pointer"
              aria-label="Add to Wishlist"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 sm:h-5 sm:w-5 transition-colors duration-200 ${
                  isWishlisted 
                    ? "text-red-500 dark:text-red-400 fill-current" 
                    : "text-gray-600 dark:text-white"
                }`}
                fill={isWishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={isWishlisted ? "0" : "2"}
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}