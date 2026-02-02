import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet"; 
import Card2 from "../Components/card2";
import a from "../images/a.png";
import b from "../images/b.png";
import c from "../images/c.png";
import d from "../images/d.png";
import e from "../images/e.png";
import f from "../images/f.png";
import Marquee from "react-fast-marquee";

const Categories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const Data = [
    { img: f, category: "Fruits" },
    { img: a, category: "Vegetables" },
    { img: b, category: "Flowers" },
    { img: c, category: "Nuts" },
    { img: d, category: "Spices" },
    { img: e, category: "Herbal" },
  ];

  const menuData = {
    Fruits: [
      "Banana",
      "Papaya",
      "Sapota",
      "Muskmelon",
      "Amla",
      "Pineapple",
      "Grape",
      "Pear",
      "Kiwi",
      "Apple",
      "Cherry",
      "Strawberry",
      "Cocoa",
      "Pomegranate",
      "Avocado",
      "Jackfruit",
      "Beri",
      "Mango",
      "Guava",
      "Watermelon",
      "Custard Apple",
      "Coconut",
      "Lychee Love",
      "Peach",
      "Passion Fruit Paradise",
      "Dragon Fruit Delight Plum",
      "Datesplam",
      "Fig",
    ],
    Vegetables: [
      "Beetroot",
      "Carrot",
      "Green Chilly",
      "Sweet Potato",
      "Cucumber",
      "Pumpkin",
      "Mint",
      "Tomato",
      "Garlic",
      "Corn",
    ],
    Flowers: ["Hibiscus", "Jasmine", "Sunflower Butter", "Rose"],
    Nuts: [
      "Almond",
      "Ground Nuts",
      "Fig",
      "Walnut",
      "Black Walnut",
      "Cashew Nut",
      "Pistachio",
      "Sesame",
    ],
    Spices: ["Cinnamon", "Cardamon", "Fennel"],
    Herbal: ["Aloe Vera", "Basil"],
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 bg-gray-50">
     
      <Helmet>
        <title>
          Categories | Frutico - Fresh Fruits, Vegetables, Nuts & More
        </title>
        <meta
          name="description"
          content="Explore Frutico categories including Fruits, Vegetables, Flowers, Nuts, Spices, and Herbal selections. Fresh, natural, and sourced with care."
        />
        <meta
          name="keywords"
          content="Frutico categories, fruits, vegetables, flowers, nuts, spices, herbal, fresh produce, organic"
        />
        <link rel="canonical" href="https://www.ifrutico.com/categories" />
       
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
      
      <motion.h1
        id="categories"
        className="font-berkshire text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-8 text-center text-gray-900"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Explore Our <span className="text-green-700">Categories</span>
      </motion.h1>
      <hr className="w-1/2 border-gray-300 mb-6 sm:mb-8" />
      
      <AnimatePresence>
        <motion.div
          className="w-full max-w-7xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Marquee
            speed={50}
            gradient={false}
            pauseOnHover
            className="select-none"
          >
            <div className="flex items-center justify-center">
              {Data.map((curr, index) => (
                <motion.div
                  className="mx-4 md:mx-5 lg:mx-6"
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <Card2 img={curr.img} category={curr.category} />
                </motion.div>
              ))}
            </div>
          </Marquee>
        </motion.div>

        <motion.div
          className="w-full max-w-7xl mt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Marquee
            speed={50}
            gradient={true}
            pauseOnHover
            direction="right"
            className="select-none"
          >
            <div className="flex items-center justify-center">
              {Data.map((curr, index) => (
                <motion.div
                  className="mx-4 md:mx-5 lg:mx-6"
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <Card2 img={curr.img} category={curr.category} />
                </motion.div>
              ))}
            </div>
          </Marquee>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Categories;
