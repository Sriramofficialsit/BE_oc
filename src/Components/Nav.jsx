import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../images/logo.png";
import logo1 from "../images/logo.png";

const Nav = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const navItems = [
    "Favorites",
    "Categories",
    "About Us",
    "Dealership",
    "Contact us",
  ];

  return (
    <>
      <nav
        className="w-full fixed top-0 z-50"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className=":gap-10 bg-gradient-to-br from-[#8cc23d] to-green-500 py-2 sm:py-3 md:py-3.5 px-4 sm:px-6 md:px-8 lg:px-10 shadow-md flex items-center justify-between rounded-br-lg rounded-bl-lg">
          <div className="flex items-center">
            <div className="block lg:hidden">
              <motion.button
                onClick={toggleSidebar}
                className="focus:outline-none"
                aria-label={
                  isSidebarOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={isSidebarOpen}
                aria-controls="mobile-menu"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 sm:w-7 sm:h-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </motion.button>
            </div>

            <motion.a
              href="/"
              aria-label="Frutico Home"
              className="flex items-center"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={logo1}
                alt="Frutico Logo - Natural Fruit Ice Cream & Organic Dairy"
                className="h-9 sm:h-10 md:h-11 ml-3 sm:ml-4"
                loading="eager"
                width="120"
                height="40"
              />
            </motion.a>
          </div>

          <div className="hidden lg:flex items-center gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-gray-700 hover:underline cursor-pointer text-sm sm:text-base lg:text-lg xl:text-xl font-bellota"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, color: "#15803d" }}
                aria-label={`Navigate to ${item}`}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            id="mobile-menu"
            className="fixed inset-y-0 left-0 w-56 sm:w-64 md:w-72 bg-[#DBF26B] shadow-lg z-50 lg:hidden"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex justify-between items-center p-3 sm:p-4">
              <motion.img
                src={logo}
                alt="Frutico Mobile Logo"
                className="h-9 sm:h-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.button
                onClick={toggleSidebar}
                className="focus:outline-none"
                aria-label="Close menu"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 sm:w-7 sm:h-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>
            </div>

            <div className="flex flex-col gap-2 sm:gap-3 p-3 sm:p-4">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-gray-700 hover:underline cursor-pointer text-base sm:text-lg md:text-xl font-bellota"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, color: "#15803d" }}
                  aria-label={`Navigate to ${item}`}
                  onClick={toggleSidebar}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={toggleSidebar}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
