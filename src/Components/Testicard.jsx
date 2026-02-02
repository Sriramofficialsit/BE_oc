import React from "react";
import { motion } from "framer-motion";

const Testicard = ({ name, des, img }) => {
  return (
    <motion.div
      className="flex px-4 py-10 rounded-xl shadow-lg hover:shadow-2xl border-2 mx-2 sm:mx-4 bg-white w-full max-w-[90vw] sm:max-w-[600px] md:max-w-[700px] h-auto"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
    >
      <div>
        <img
          src={img}
          alt={`Photo of ${name}`}
          className="w-32 sm:w-40 md:w-48 h-32 sm:h-40 object-cover rounded-xl shadow-lg mr-3 sm:mr-5"
        />
      </div>
      <div className="flex flex-col justify-between flex-1">
        <div>
          
          <motion.h2
            className="pl-1 font-bold text-base sm:text-lg md:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            {name}
          </motion.h2>

         
          <div
            className="flex gap-1 sm:gap-2"
            aria-label="Rating: 3 out of 3 stars"
          >
            {[1, 2, 3].map((_, index) => (
              <motion.svg
                key={index}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="yellow"
                className="w-4 h-4 sm:w-5 sm:h-5"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              >
                <path
                  fillRule="evenodd"
                  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                  clipRule="evenodd"
                />
              </motion.svg>
            ))}
          </div>
        </div>

        <motion.div
          className="w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <p className="text-wrap font-bellota text-sm sm:text-base md:text-lg line-clamp-3">
            {des}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Testicard;
