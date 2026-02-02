import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import post from "../images/post.png";

const Aboutus = () => {
  const listVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      id="about-us"
      className="min-h-screen flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 bg-gray-50"
    >
      <Helmet>
        <title>
          About Us | Frutico - Natural Fruit Ice Cream & Organic Dairy
        </title>
        <meta
          name="description"
          content="Discover Frutico’s journey from Vigneshwara Agro Products dairy farming since 2007 to crafting natural fruit ice creams with pure ingredients and tradition."
        />
        <meta
          name="keywords"
          content="Frutico, About Frutico, natural fruit ice cream, organic dairy, Kolli Hills fruits, Nilgiri dry fruits, Vigneshwara Agro Products"
        />
        <link rel="canonical" href="https://www.ifrutico.com/about" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Frutico",
            url: "https://www.ifrutico.com",
            logo: "https://www.ifrutico.com/logo.png",
            sameAs: [
              "https://www.facebook.com/frutico",
              "https://www.instagram.com/frutico",
            ],
          })}
        </script>
      </Helmet>

      <motion.div
        className="flex items-center justify-center mb-8 sm:mb-10 md:mb-12"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="font-berkshire text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center text-gray-900">
          <span className="text-green-700">About</span> Us
        </h1>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-7xl gap-6 sm:gap-8 lg:gap-12">
        <motion.div
          className="w-full lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <motion.img
            src={post}
            alt="Frutico Dairy Farming"
            className="w-full max-w-[16rem] sm:max-w-[20rem] md:max-w-[24rem] lg:max-w-[28rem] xl:max-w-[32rem] h-auto object-contain rounded-lg shadow-xl"
            loading="lazy"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <motion.div
          className="w-full lg:w-1/2 flex flex-col text-center lg:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <p className="font-bellota text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-700 mb-4 sm:mb-6 leading-relaxed">
            Since 2007,{" "}
            <span className="font-bold text-green-700">
              Vigneshwara Agro Products
            </span>{" "}
            has been dedicated to dairy farming, and now we’re excited to
            introduce <span className="font-bold">Frutico</span>, our new line
            of real fruit ice creams crafted with love and tradition.
          </p>
          <ul className="font-bellota text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 space-y-3 sm:space-y-4">
            {[
              {
                title: "100% Natural Ingredients",
                text: "Made with milk, milk solids, sulphur-free sugar, natural colors, and hand-picked fruits and dry fruits from Kolli Hills and Nilgiri, ripened naturally on the tree.",
              },
              {
                title: "Premium Quality",
                text: "We use A-grade berries and dry fruits, sourced from local villages, ensuring authenticity and freshness in every scoop.",
              },
              {
                title: "Our Vision",
                text: "Expanding into pure milk and milk products, we aim to bring nature’s finest to your table.",
              },
              {
                title: "Join Us",
                text: "We’re seeking dealers and suppliers across South India to share Frutico’s pure, traditional flavors with the world.",
              },
            ].map((item, index) => (
              <motion.li
                key={index}
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <h2 className="text-green-700 font-semibold inline">
                  {item.title}:
                </h2>{" "}
                {item.text}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default Aboutus;
