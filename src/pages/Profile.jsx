import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import { logout } from "../slices/authSlice";

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Retrieve user data from Redux auth slice
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully!");
    navigate("/");
  };

  // Helper for initial avatar fallback if user image isn't available
  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-[85vh] py-12 px-4 flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="w-full max-w-xl bg-white dark:bg-slate-800/80 rounded-2xl shadow-xl border border-slate-200/80 dark:border-slate-700/60 overflow-hidden backdrop-blur-md">
        
        {/* Decorative Header Banner */}
        <div className="h-28 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative" />

        {/* Profile Card Body */}
        <div className="px-6 pb-8 relative">
          
          {/* Avatar Section */}
          <div className="flex justify-between items-end -mt-14 mb-6">
            <div className="relative">
              {user?.image || user?.avatar ? (
                <img
                  src={user?.image || user?.avatar}
                  alt={user?.firstName || user?.name || "User Avatar"}
                  className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white dark:ring-slate-800 shadow-md bg-slate-100 dark:bg-slate-700"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl ring-4 ring-white dark:ring-slate-800 shadow-md bg-blue-600 text-white font-bold text-2xl flex items-center justify-center">
                  {getInitials(user?.firstName ? `${user.firstName} ${user.lastName}` : user?.name)}
                </div>
              )}
            </div>

            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              {user?.role || "Member"}
            </span>
          </div>

          {/* User Name & Info */}
          <div className="mb-6 space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {user?.firstName 
                ? `${user.firstName} ${user.lastName || ""}` 
                : user?.name || "User Profile"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {user?.email || "no-email@domain.com"}
            </p>
          </div>

          {/* Key Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100 dark:border-slate-700/60 text-sm mb-6">
            <div className="p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-400 dark:text-slate-500 block mb-1">Username</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">
                @{user?.username || "user"}
              </span>
            </div>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-400 dark:text-slate-500 block mb-1">Gender</span>
              <span className="font-medium text-slate-700 dark:text-slate-200 capitalize">
                {user?.gender || "Not Specified"}
              </span>
            </div>
          </div>

          {/* Quick Actions & Navigation */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              to="/cart"
              className="w-full sm:flex-1 py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-700/60 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm transition-colors text-center"
            >
              My Orders
            </Link>

            <button
              onClick={handleLogout}
              className="w-full sm:flex-1 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-sm transition-colors shadow-sm text-center flex items-center justify-center gap-2"
            >
              Logout
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}