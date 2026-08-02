import React from 'react';
import content from '../data/content';

import watchimg from '../assets/images/watchimg.png';
import manimg from '../assets/images/manimg.png';
import plantimg from '../assets/images/plantimg.png';
import headphoneimg from '../assets/images/headphoneimg.png';
import chairimg from '../assets/images/chairimg.png';
import { useNavigate } from 'react-router-dom';

const { hero, categories, flashSale } = content.homeContent;

export default function Home() {
  const navigate = useNavigate();
  const handleShopClick = () => {
    navigate('/products');
  };

  return (
    <div className="w-full min-h-screen bg-[#F4F5FB] text-slate-900 font-sans transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      
      {/* SECTION 1: HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left Text Content */}
        <div className="space-y-4 sm:space-y-5 max-w-xl text-center lg:text-left mx-auto lg:mx-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 tracking-wider uppercase dark:bg-blue-900/40 dark:text-blue-300">
            {hero.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight dark:text-white">
            {hero.titleLine1} <br />
            <span className="italic font-normal text-blue-600 dark:text-blue-400">
              {hero.titleLine2}
            </span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed dark:text-slate-400">
            {hero.description}
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
            <button 
              onClick={handleShopClick}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl transition duration-200 shadow-md shadow-blue-200 dark:bg-blue-500 dark:hover:bg-blue-600 dark:shadow-none cursor-pointer"
            >
              {hero.primaryBtn}
            </button>
          </div>
        </div>

        {/* Right Image Container */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden shadow-xl shadow-slate-200 bg-slate-100 dark:bg-slate-900 dark:shadow-none">
            <img
              src={watchimg}
              alt="Artisanal Watch Collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Section Header */}
        <div className="flex flex-row justify-between items-end mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
              {categories.heading}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 dark:text-slate-400">
              {categories.subheading}
            </p>
          </div>
          <button 
            onClick={() => navigate('/categories')} 
            className="text-xs sm:text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400 whitespace-nowrap cursor-pointer"
          >
            {categories.exploreAll}
          </button>
        </div>

        {/* Category Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Audio Card */}
          <div className="relative md:row-span-2 rounded-2xl overflow-hidden bg-slate-200 min-h-[240px] sm:min-h-[280px] md:min-h-[360px] group shadow-sm dark:bg-slate-900">
            <img
              src={headphoneimg}
              alt="Audio Essentials"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 flex flex-col justify-end">
              <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium">
                {categories.items.audio.tag}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                {categories.items.audio.title}
              </h3>
            </div>
          </div>

          {/* Fashion Card */}
          <div className="relative sm:col-span-1 md:col-span-2 rounded-2xl overflow-hidden bg-slate-200 min-h-[180px] group shadow-sm dark:bg-slate-900">
            <img
              src={manimg}
              alt="Fashion Apparel"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 right-5 text-right bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-3 py-1.5 rounded-xl">
              <span className="text-[10px] uppercase tracking-widest text-slate-700 font-semibold dark:text-slate-300 block">
                {categories.items.fashion.tag}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 dark:text-white">
                {categories.items.fashion.title}
              </h3>
            </div>
          </div>

          {/* Home Decor Card */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-200 min-h-[160px] sm:min-h-[180px] group shadow-sm dark:bg-slate-900">
            <img
              src={plantimg}
              alt="Home & Living"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 flex flex-col justify-end">
              <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium">
                {categories.items.decor.tag}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                {categories.items.decor.title}
              </h3>
            </div>
          </div>

          {/* New Arrivals Card */}
          <div 
            onClick={handleShopClick}
            className="relative rounded-2xl overflow-hidden bg-blue-50 border border-blue-100/50 min-h-[160px] sm:min-h-[180px] p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-100/60 transition duration-300 dark:bg-slate-900 dark:border-slate-800 dark:hover:bg-slate-800/80"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-blue-600 shadow-sm mb-2 text-xs dark:bg-slate-800 dark:text-blue-400">
              {categories.items.newArrivals.badgeLetter}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {categories.items.newArrivals.title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 dark:text-slate-400">
              {categories.items.newArrivals.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: FLASH SALE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-[#1E253B] rounded-2xl p-6 sm:p-8 md:p-10 text-white grid grid-cols-1 lg:grid-cols-2 gap-8 items-center shadow-lg dark:bg-slate-900 dark:border dark:border-slate-800">
          {/* Banner Text */}
          <div className="space-y-4 text-center lg:text-left">
            <span className="inline-block px-2.5 py-1 bg-amber-600 text-white text-[11px] font-bold rounded-md uppercase tracking-wide">
              {flashSale.badge}
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              {flashSale.title}
            </h2>

            <div>
              <button 
                onClick={handleShopClick}
                className="w-full sm:w-auto px-6 py-3 bg-white text-slate-900 font-semibold text-xs sm:text-sm rounded-xl hover:bg-slate-100 transition duration-200 dark:bg-slate-100 dark:hover:bg-white cursor-pointer"
              >
                {flashSale.buttonText}
              </button>
            </div>
          </div>

          {/* Banner Product Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-xl overflow-hidden bg-slate-800 aspect-[16/9] shadow-md dark:bg-slate-950">
              <img
                src={chairimg}
                alt="Living Room Furniture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}