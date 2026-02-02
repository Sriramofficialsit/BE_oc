import React from "react";
import { motion } from "framer-motion";

const Card2 = ({ category, img }) => {
  const altText = `${category} – Frutico Natural Product Category`;

  return (
    <motion.div
      className="flex flex-col items-center justify-between border-2 rounded-3xl px-4 py-3 shadow-md hover:shadow-lg mx-2 sm:mx-4 bg-gradient-to-br from-yellow-200 to-gray-300 w-full max-w-[16rem] sm:max-w-[18rem] md:max-w-[20rem] h-auto"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ rotate: 1, boxShadow: "0px 8px 16px rgba(0,0,0,0.2)" }}
      role="region"
      aria-label={`Product category: ${category}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <img
          src={img}
          alt={altText}
          loading="lazy"
          width="320"
          height="180"
          className="w-full h-32 sm:h-36 object-cover rounded-md"
        />
      </motion.div>

      <motion.div
        className="flex bg-green-500 px-4 sm:px-6 py-2 text-white rounded-xl shadow-md hover:bg-green-600 hover:shadow-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          scale: [1, 1.05, 1],
          transition: { repeat: Infinity, duration: 1.5 },
        }}
      >
        <button
          className="cursor-default font-bellota flex items-center gap-2 font-bold text-sm sm:text-base"
          aria-label={`Category button: ${category}`}
        >
          {category}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Card2;
