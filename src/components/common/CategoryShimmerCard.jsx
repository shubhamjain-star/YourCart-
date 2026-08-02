import React from "react";

export default function CategoryShimmerCard() {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-md animate-pulse flex flex-col w-full h-full transition-colors duration-300">

      {/* Image Placeholder */}
      <div className="h-40 sm:h-48 lg:h-52 bg-gray-50 dark:bg-gray-100 flex items-center justify-center border-b border-gray-200 dark:border-gray-800 shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-lg bg-gray-200 dark:bg-gray-300"></div>
      </div>

      {/* Content Placeholder */}
      <div className="p-4 sm:p-5 bg-gray-50 dark:bg-[#1F2937] flex flex-col flex-1 justify-between">

        <div>
          {/* Category Name Skeleton */}
          <div className="h-5 sm:h-6 w-3/4 rounded bg-gray-300 dark:bg-slate-600"></div>

          {/* Product Count Skeleton */}
          <div className="mt-3 h-4 w-24 sm:w-28 rounded bg-gray-200 dark:bg-slate-700"></div>
        </div>

        {/* Button Skeleton */}
        <div className="mt-4 h-10 sm:h-11 w-full rounded-lg bg-gray-300 dark:bg-slate-700"></div>

      </div>
    </div>
  );
}