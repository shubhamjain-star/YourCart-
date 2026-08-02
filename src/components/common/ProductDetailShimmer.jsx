import React from "react";

export default function ProductDetailsShimmer() {
  return (
    <div className="animate-pulse p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto transition-colors duration-300 w-full">

      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">

        {/* Left Image */}
        <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-3 sm:p-6 bg-white dark:bg-slate-900">
          <div className="h-64 sm:h-96 lg:h-[480px] w-full rounded-lg bg-gray-200 dark:bg-slate-800"></div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-between">

          <div>
            {/* Title */}
            <div className="h-7 sm:h-10 w-3/4 rounded bg-gray-300 dark:bg-slate-700"></div>

            {/* Description */}
            <div className="mt-4 sm:mt-6 space-y-2.5 sm:space-y-3">
              <div className="h-3.5 sm:h-4 w-full rounded bg-gray-200 dark:bg-slate-800"></div>
              <div className="h-3.5 sm:h-4 w-11/12 rounded bg-gray-200 dark:bg-slate-800"></div>
              <div className="h-3.5 sm:h-4 w-10/12 rounded bg-gray-200 dark:bg-slate-800"></div>
            </div>

            {/* Price */}
            <div className="mt-6 sm:mt-8 h-8 sm:h-10 w-28 sm:w-36 rounded bg-gray-300 dark:bg-slate-700"></div>

            {/* Specifications */}
            <div className="mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-y-5 sm:gap-x-12">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col">
                  <div className="h-3.5 w-20 rounded bg-gray-300 dark:bg-slate-700"></div>
                  <div className="mt-1.5 h-3.5 w-28 rounded bg-gray-200 dark:bg-slate-800"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="h-11 sm:h-12 w-full sm:w-44 rounded-lg bg-gray-300 dark:bg-slate-700"></div>
            <div className="h-11 sm:h-12 w-full sm:w-44 rounded-lg bg-gray-300 dark:bg-slate-700"></div>
          </div>

        </div>

      </div>

      {/* Reviews Section */}
      <div className="mt-10 sm:mt-16">

        <div className="h-6 sm:h-8 w-36 sm:w-40 rounded bg-gray-300 dark:bg-slate-700 mb-6 sm:mb-8"></div>

        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="mb-4 sm:mb-6 rounded-xl border border-gray-200 dark:border-slate-800 p-4 sm:p-6 bg-white dark:bg-slate-900"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gray-300 dark:bg-slate-800 shrink-0"></div>

              <div className="flex-1 min-w-0">
                <div className="h-4 sm:h-5 w-32 sm:w-40 rounded bg-gray-300 dark:bg-slate-700"></div>
                <div className="mt-2 h-3.5 w-20 sm:w-28 rounded bg-gray-200 dark:bg-slate-800"></div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
              <div className="h-3.5 sm:h-4 w-full rounded bg-gray-200 dark:bg-slate-800"></div>
              <div className="h-3.5 sm:h-4 w-11/12 rounded bg-gray-200 dark:bg-slate-800"></div>
              <div className="h-3.5 sm:h-4 w-9/12 rounded bg-gray-200 dark:bg-slate-800"></div>
            </div>
          </div>
        ))}

      </div>

      {/* Related Products Section */}
      <div className="mt-10 sm:mt-16">

        <div className="h-6 sm:h-8 w-48 sm:w-56 rounded bg-gray-300 dark:bg-slate-700 mb-6 sm:mb-8"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-gray-200 dark:border-slate-800 p-3.5 sm:p-4 bg-white dark:bg-slate-900"
            >
              <div className="h-36 sm:h-40 rounded bg-gray-200 dark:bg-slate-800"></div>
              <div className="mt-3 sm:mt-4 h-4 sm:h-5 rounded bg-gray-300 dark:bg-slate-700"></div>
              <div className="mt-2.5 h-3.5 w-3/4 rounded bg-gray-200 dark:bg-slate-800"></div>
              <div className="mt-3.5 h-7 sm:h-8 w-20 sm:w-24 rounded bg-gray-300 dark:bg-slate-700"></div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}