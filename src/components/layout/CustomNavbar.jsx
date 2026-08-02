import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";

import { toggleTheme } from "../../slices/themeSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

export default function CustomNavbar() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = isAuthenticated
    ? cartItems.reduce((total, item) => total + item.quantity, 0)
    : 0;

  const wishlistCount = isAuthenticated ? wishlistItems.length : 0;

  const [animateCart, setAnimateCart] = useState(false);
  const [animateWishlist, setAnimateWishlist] = useState(false);

  // Animate cart badge when count changes
  useEffect(() => {
    if (cartCount === 0) return;

    setAnimateCart(true);

    const timer = setTimeout(() => {
      setAnimateCart(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [cartCount]);

  // Animate wishlist badge when count changes
  useEffect(() => {
    if (wishlistCount === 0) return;

    setAnimateWishlist(true);

    const timer = setTimeout(() => {
      setAnimateWishlist(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [wishlistCount]);

  const navItems = isAuthenticated
    ? [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Categories", path: "/categories" },
        { name: "Wishlist", path: "/wishlist" },
        { name: "Cart", path: "/cart" },
        { name: "Profile", path: "/profile" },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Categories", path: "/categories" },
        { name: "Sign In", path: "/login" },
      ];

  return (
    <nav className="sticky top-0 z-50 min-h-16 sm:min-h-20 lg:min-h-24 border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 sm:px-8 lg:px-12 shadow-sm dark:border-slate-800 dark:bg-slate-900/95 transition-colors duration-300">
      <div className="flex h-16 sm:h-20 lg:h-24 items-center justify-between w-full max-w-7xl mx-auto">
        
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-blue-600 transition-colors duration-300 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-600 shrink-0"
        >
          YourCart
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:gap-8 lg:flex">
          {navItems.map((item) => {
            let count = null;
            let animate = false;

            if (item.name === "Cart") {
              count = cartCount;
              animate = animateCart;
            } else if (item.name === "Wishlist") {
              count = wishlistCount;
              animate = animateWishlist;
            }

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative text-sm lg:text-base font-semibold transition-colors duration-300 ${
                    isActive
                      ? "text-blue-600 dark:text-blue-500"
                      : "text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-500"
                  }`
                }
              >
                {item.name}

                {isAuthenticated && count > 0 && (
                  <span
                    className={`absolute -top-2 -right-4 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow transition-transform duration-200 ${
                      animate ? "scale-125" : "scale-100"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Controls (Theme Toggle & Mobile Menu Switcher) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle Theme"
            className="rounded-full p-2 transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <FontAwesomeIcon
              icon={mode === "light" ? faMoon : faSun}
              className={`text-lg sm:text-xl transition-all duration-300 ${
                mode === "light"
                  ? "text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
                  : "text-yellow-400 hover:text-yellow-300"
              }`}
            />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="rounded-md p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-500 lg:hidden cursor-pointer"
          >
            <FontAwesomeIcon
              icon={isMobileMenuOpen ? faXmark : faBars}
              className="text-xl"
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {navItems.map((item) => {
            let count = null;

            if (item.name === "Cart") {
              count = cartCount;
            } else if (item.name === "Wishlist") {
              count = wishlistCount;
            }

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-400"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60"
                  }`
                }
              >
                <span>{item.name}</span>

                {isAuthenticated && count > 0 && (
                  <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white shadow">
                    {count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      )}
    </nav>
  );
}