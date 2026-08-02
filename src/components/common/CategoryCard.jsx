import React from "react";

export default function CategoryCard({
  image,
  name,
  itemCount,
  onExplore,
}) {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-2xl hover:shadow-gray-400/30 dark:hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 flex flex-col w-full h-full">
      
      {/* Image Container */}
      <div className="h-40 sm:h-48 lg:h-52 bg-gray-50 dark:bg-gray-100 flex items-center justify-center border-b border-gray-200 dark:border-gray-800 shrink-0">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-contain p-3 sm:p-4"
          />
        ) : (
          <span className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm">
            Category Image
          </span>
        )}
      </div>

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-gray-100 dark:bg-[#1F2937]">
        <div>
          <h2 className="text-slate-900 dark:text-white text-lg sm:text-xl font-bold leading-tight">
            {name}
          </h2>

          <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base mt-2 sm:mt-3">
            <span className="text-amber-600 dark:text-yellow-400 font-semibold">
              {itemCount}
            </span>{" "}
            Products
          </p>
        </div>

        <button
          onClick={onExplore}
          className="mt-4 w-full h-10 sm:h-11 flex items-center justify-center bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white rounded-lg text-sm sm:text-base font-semibold transition-all duration-200 shadow-sm cursor-pointer"
        >
          Explore
        </button>
      </div>
    </div>
  );
}