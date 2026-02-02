import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import women from "../images/women.png";

const Promote = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 bg-gray-50">
      <Helmet>
        <title>Frutico Classic Ice Creams - Pure Natural Ingredients</title>
        <meta
          name="description"
          content="Relive the sweet memories of classic ice creams with Frutico. Made from pure milk, handpicked fruits from Kolli Hills & Nilgiris, natural colors, and premium dry fruits. No artificial additives."
        />
        <meta
          name="keywords"
          content="Frutico, classic ice creams, natural ice cream, Kolli Hills fruits, Nilgiris fruits, premium dry fruits, organic ice cream"
        />
        <meta property="og:title" content="Frutico Classic Ice Creams" />
        <meta
          property="og:description"
          content="Relive the sweet memories of classic ice creams with Frutico, crafted using natural fruits and premium ingredients."
        />
        <meta
          property="og:image"
          content="https://www.ifrutico.com/images/women.png"
        />
        <meta property="og:url" content="https://www.ifrutico.com/#promote" />
        <link rel="canonical" href="https://www.ifrutico.com/#promote" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Frutico Classic Ice Creams",
            description:
              "Frutico classic ice creams made from pure milk, handpicked fruits, and premium dry fruits.",
            url: "https://www.ifrutico.com/#promote",
          })}
        </script>
      </Helmet>

      <motion.div
        className="w-full md:w-1/2 flex justify-center mb-6 md:mb-0"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.img
          src={women}
          alt="Frutico Promotion"
          className="w-full max-w-[16rem] sm:max-w-[20rem] md:max-w-[24rem] lg:max-w-[28rem] xl:max-w-[32rem] h-auto object-contain rounded-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      <motion.div
        className="w-full md:w-1/2 flex flex-col text-center md:text-left gap-6 sm:gap-8 px-4 sm:px-5"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <h1 className="font-berkshire text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-green-700">
          <span className="text-gray-900">
            Relive the Sweet <br /> Memories of Classic <br />
          </span>
          Ice Creams
        </h1>

        <p className="font-bellota text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-700">
          Frutico is made using pure milk, milk solids, sulphur-free sugar,
          natural colours, fresh fruits, and premium dry fruits—with no
          artificial flavours or additives. Our fruits are handpicked from the
          lush Kolli Hills and the Nilgiris, sourced directly from nearby
          villages. We ensure that every fruit is naturally tree-ripened before
          being selected for production, preserving both nutrition and taste.
        </p>

        <motion.div
          className="flex justify-center md:justify-start"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="#categories"
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg hover:bg-green-700 hover:shadow-lg transition-all duration-300 text-sm sm:text-base md:text-lg"
          >
            Explore Our Menu
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-4 h-4 sm:w-5 sm:h-5"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </motion.svg>
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Promote;
