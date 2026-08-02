import React from "react";

export default function ShimmerCard() {
  return (
    <div className="w-full max-w-sm sm:max-w-xs rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-md bg-white dark:bg-[#111827] animate-pulse flex flex-col h-full min-h-[460px] sm:min-h-[480px] transition-colors duration-300">

      {/* Image Placeholder */}
      <div className="h-40 sm:h-48 bg-gray-100 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-800 shrink-0"></div>

      {/* Content Placeholder */}
      <div className="p-3.5 sm:p-4 bg-gray-50 dark:bg-[#1F2937] flex flex-col flex-1 justify-between">

        <div>
          {/* Category */}
          <div className="h-3 w-16 sm:w-20 rounded bg-gray-200 dark:bg-slate-700"></div>

          {/* Title */}
          <div className="mt-2.5 h-4 sm:h-5 w-5/6 rounded bg-gray-300 dark:bg-slate-600"></div>
          <div className="mt-1.5 h-4 sm:h-5 w-3/5 rounded bg-gray-300 dark:bg-slate-600"></div>

          {/* Brand */}
          <div className="mt-3.5 h-3.5 sm:h-4 w-20 sm:w-24 rounded bg-gray-200 dark:bg-slate-700"></div>

          {/* Rating */}
          <div className="mt-3 h-3.5 sm:h-4 w-14 sm:w-16 rounded bg-gray-200 dark:bg-slate-700"></div>

          {/* Price */}
          <div className="mt-4 h-6 sm:h-7 w-20 sm:w-24 rounded bg-gray-300 dark:bg-slate-600"></div>
        </div>

        {/* Action Buttons Placeholder */}
        <div className="mt-4 pt-2 space-y-2.5">

          {/* Main Action Button (View Details) */}
          <div className="h-9 sm:h-10 w-full rounded-lg bg-gray-300 dark:bg-slate-700"></div>

          {/* Cart & Wishlist Buttons */}
          <div className="flex gap-2">
            <div className="flex-1 h-9 sm:h-10 rounded-lg bg-gray-300 dark:bg-slate-700"></div>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gray-300 dark:bg-slate-700 shrink-0"></div>
          </div>

        </div>

      </div>
    </div>
  );
}