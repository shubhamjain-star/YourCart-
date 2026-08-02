import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import ProductListCard from "../components/common/ProductListCard";
import {
  updateQuantity,
  removeFromCart,
} from "../slices/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 mb-4 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <svg className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 dark:text-slate-400 mt-2 text-sm sm:text-base max-w-md">
          Looks like you haven't added anything to your cart yet. Explore our products and find something you love!
        </p>
        <Link
          to="/products"
          className="mt-6 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium text-sm transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      <h1 className="mb-6 sm:mb-8 text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
        Shopping Cart <span className="text-base sm:text-lg font-normal text-slate-500 dark:text-slate-400">({cartItems.length} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {cartItems.map((item) => (
            <ProductListCard
              key={item.id}
              product={item}
              showQuantity={true}
              onIncrease={() =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: item.quantity + 1,
                  })
                )
              }
              onDecrease={() =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: item.quantity - 1,
                  })
                )
              }
              onRemove={() =>
                dispatch(removeFromCart(item.id))
              }
            />
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-4">
              Order Summary
            </h2>

            <div className="mt-4 space-y-3 text-xs sm:text-sm text-gray-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {shipping === 0 ? <span className="text-green-600 dark:text-green-400">Free</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {subtotal <= 100 && (
                <p className="text-[11px] text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800/60 p-2 rounded-md">
                  💡 Add ${(100 - subtotal).toFixed(2)} more to qualify for FREE shipping!
                </p>
              )}

              <div className="border-t border-gray-100 dark:border-slate-800 pt-3 flex justify-between items-center text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <span>Total</span>
                <span className="text-blue-600 dark:text-blue-400 text-xl font-extrabold">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 sm:py-3.5 font-semibold text-white transition-all hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer text-sm sm:text-base">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}