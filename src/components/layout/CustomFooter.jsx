import React from "react";
import content from "../../data/content";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

export default function CustomFooter() {
  const { footerContent } = content;
  return (
    <footer className="w-full border-t border-blue-100 bg-blue-50 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 dark:border-slate-800 dark:bg-slate-950 transition-colors duration-300">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:gap-16 border-b border-blue-200 px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 md:grid-cols-12 dark:border-slate-800">

        {/* Brand */}
        <div className="space-y-4 sm:space-y-6 md:col-span-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-blue-600 transition-colors duration-300 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-600">
            {footerContent.brand.title}
          </h2>

          <p className="max-w-sm text-sm sm:text-base leading-6 sm:leading-7 text-slate-600 dark:text-slate-400">
            {footerContent.brand.description}
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-blue-500 dark:hover:text-white active:scale-95"
            >
              <FontAwesomeIcon icon={faFacebookF} className="text-sm sm:text-base" />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-blue-500 dark:hover:text-white active:scale-95"
            >
              <FontAwesomeIcon icon={faInstagram} className="text-sm sm:text-base" />
            </a>

            <a
              href="#"
              aria-label="Twitter"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-blue-500 dark:hover:text-white active:scale-95"
            >
              <FontAwesomeIcon icon={faTwitter} className="text-sm sm:text-base" />
            </a>
          </div>
        </div>

        {/* Footer Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:col-span-8">
          {footerContent.sections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 sm:mb-6 text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                {section.title}
              </h3>

              <ul className="space-y-2.5 sm:space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs sm:text-sm text-slate-600 transition-colors duration-300 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-500"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mx-auto mt-8 sm:mt-10 flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-slate-500 text-center sm:text-left dark:text-slate-400">
        <p>© 2026 YourCart Global. All rights reserved.</p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {footerContent.bottomLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}