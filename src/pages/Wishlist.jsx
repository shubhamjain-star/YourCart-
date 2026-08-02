import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductListCard from "../components/common/ProductListCard";
import { removeFromWishlist, clearWishlist } from "../slices/wishlistSlice";
import { addToCart } from "../slices/cartSlice";

export default function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist?.wishlistItems || []
  );

  const handleMoveAllToCart = () => {
    wishlistItems.forEach((item) => {
      dispatch(addToCart({ ...item, quantity: 1 }));
      dispatch(removeFromWishlist(item.id));
    });
  };

  const handleClearWishlist = () => {
    dispatch(clearWishlist());
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center transition-colors duration-300">
        <div className="w-16 h-16 mb-4 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Your Wishlist is Empty
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
          Explore our product collection and save items to your personal list to review or purchase later.
        </p>
        <Link
          to="/products"
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md transition-colors duration-200"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            My Wishlist
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {wishlistItems.length} {wishlistItems.length === 1 ? "saved item" : "saved items"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleMoveAllToCart}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors duration-200"
          >
            Move All to Cart
          </button>
          <button
            onClick={handleClearWishlist}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl transition-colors duration-200"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* ITEMS LIST */}
      <div className="grid gap-4 sm:gap-6">
        {wishlistItems.map((item) => (
          <ProductListCard
            key={item.id}
            product={item}
            showQuantity={false}
            onRemove={() => dispatch(removeFromWishlist(item.id))}
          />
        ))}
      </div>
    </div>
  );
}