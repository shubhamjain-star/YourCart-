import React from "react";

export default function ProductListCard({
  product,
  showQuantity = false,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 p-4 sm:p-5 transition-all duration-300 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-blue-500/10 w-full">
      
      {/* Image */}
      <div className="w-full sm:w-36 sm:h-36 lg:w-40 lg:h-40 h-48 rounded-lg bg-gray-50 dark:bg-slate-800 flex items-center justify-center p-2 shrink-0">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain rounded-md"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-slate-900 dark:text-white leading-tight truncate">
              {product.title}
            </h2>
          </div>

          {product.description && (
            <p className="text-gray-500 dark:text-slate-400 text-xs sm:text-sm mt-1.5 line-clamp-2">
              {product.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs sm:text-sm text-gray-500 dark:text-slate-400">
            {product.brand && (
              <p>
                <span className="font-medium text-slate-700 dark:text-slate-300">Brand:</span> {product.brand}
              </p>
            )}
            {product.category && (
              <p>
                <span className="font-medium text-slate-700 dark:text-slate-300">Category:</span> {product.category}
              </p>
            )}
          </div>

          {product.rating && (
            <p className="text-amber-500 text-xs sm:text-sm font-medium mt-1.5">
              ⭐ {product.rating}
            </p>
          )}

          <p className="text-green-600 dark:text-green-400 font-bold text-lg sm:text-xl mt-2">
            ${product.price}
          </p>
        </div>

        {/* Quantity Selector (Mobile Bottom / Desktop Inline) */}
        {showQuantity && (
          <div className="flex items-center gap-3 mt-4 sm:mt-3">
            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-slate-400">Qty:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={onDecrease}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-lg font-bold text-sm transition active:scale-95 cursor-pointer"
                aria-label="Decrease quantity"
              >
                -
              </button>

              <span className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base px-2 min-w-[20px] text-center">
                {product.quantity}
              </span>

              <button
                onClick={onIncrease}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-lg font-bold text-sm transition active:scale-95 cursor-pointer"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right Side Actions & Total Price */}
      <div className="flex sm:flex-col justify-between items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100 dark:border-slate-800 mt-2 sm:mt-0">
        
        <button
          onClick={onRemove}
          className="bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:hover:bg-red-900/60 dark:text-red-400 text-xs sm:text-sm font-medium px-3.5 py-2 sm:px-4 sm:py-2 rounded-lg transition-colors cursor-pointer order-1 sm:order-none"
        >
          Remove
        </button>

        {showQuantity && (
          <div className="text-right order-2 sm:order-none">
            <span className="block text-[10px] uppercase font-bold text-gray-400 dark:text-slate-500 sm:hidden">
              Total
            </span>
            <span className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 dark:text-white">
              ${(product.price * product.quantity).toFixed(2)}
            </span>
          </div>
        )}
      </div>

    </div>
  );
}