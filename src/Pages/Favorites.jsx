import React, { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import Card1 from "../Components/Card1";
import a from "../images/1.png";
import b from "../images/2.png";
import c from "../images/3.png";

const Favorites = () => {
  const Data = [
    {
      name: "Chocolate Ice Cream",
      des: "Rich chocolate with nuts",
      ratings: 4.5,
      ratingCount: 120,
      img: "https://www.ifrutico.com/assets/1-oX6EdLLp.png",
      price: 120,
      currency: "INR",
      availability: "https://schema.org/InStock",
    },
    {
      name: "Custard Apple",
      des: "Fresh custard apple",
      ratings: 4.6,
      ratingCount: 80,
      img: "https://www.ifrutico.com/assets/2-eiORoeww.png",
      price: 150,
      currency: "INR",
      availability: "https://schema.org/InStock",
    },
    {
      name: "Coffee Ice Cream",
      des: "Rich coffee beans",
      ratings: 4.5,
      ratingCount: 100,
      img: "https://www.ifrutico.com/assets/3-Bbmh6Cxf.png",
      price: 150,
      currency: "INR",
      availability: "https://schema.org/InStock",
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  
  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "ItemList",
    name: "Frutico Favorites",
    description:
      "Explore Frutico’s classic favorites, including Chocolate Ice Cream, Custard Apple, Coffee Ice Cream, and more. Fresh, natural, and delicious.",
    itemListElement: Data.map((item, i) => ({
      "@type": "Product",
      position: i + 1,
      name: item.name,
      image: item.img,
      description: item.des,
      
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: item.ratings,
        ratingCount: item.ratingCount, 
        bestRating: 5,
        worstRating: 1,
      },
      offers: {
        "@type": "Offer",
        priceCurrency: item.currency,
        price: item.price,
        availability: item.availability, 
        url: "https://www.ifrutico.com/favorites",
        
        shippingDetails: {
          "@type": "ShippingDeliveryOptions",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: "50", 
            currency: item.currency,
          },
          deliveryMethod: "https://schema.org/DeliveryModeOwnFleet",
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Local Area",
          },
        },
        
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          returnPolicyCategory: "https://schema.org/MerchantReturnFinite",
        },
      },
    })),
  };

  return (
    <div
      id="favorites"
      className="min-h-screen flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 bg-gradient-to-br from-yellow-200 to-gray-400"
    >
      <Helmet>
        <title>Favorites | Frutico - Classic Ice Cream & Fruit Treats</title>
        <meta
          name="description"
          content="Explore Frutico’s classic favorites, including Chocolate Ice Cream, Custard Apple, Coffee Ice Cream, and more. Fresh, natural, and delicious."
        />
        <meta
          name="keywords"
          content="Frutico favorites, chocolate ice cream, custard apple, coffee ice cream, classic desserts, natural ice cream"
        />
        <link rel="canonical" href="https://www.ifrutico.com/favorites" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <motion.h1
        className="font-berkshire text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-8 text-center text-gray-900"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Our <span className="text-green-700">Classic</span> Favorites
      </motion.h1>

      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-10">
        {Data.map((curr, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2, ease: "easeOut" }}
          >
            <Card1
              name={curr.name}
              des={curr.des}
              ratings={curr.ratings}
              img={curr.img}
              price={curr.price}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <button
          onClick={toggleModal}
          className="flex mt-8 items-center gap-2 bg-green-600 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg hover:bg-green-700 hover:shadow-lg transition-all duration-300 mx-auto text-sm sm:text-base md:text-lg"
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
        </button>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            className="bg-white rounded-lg p-6 sm:p-8 w-full max-w-md mx-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-berkshire text-gray-900 mb-6 text-center">
              Menu Categories
            </h2>
            <ul className="space-y-4">
              {[
                "Fruits",
                "Vegetables",
                "Flowers",
                "Nuts",
                "Spices",
                "Herbal",
              ].map((category, index) => (
                <li
                  key={index}
                  className="text-gray-800 text-lg hover:text-green-600 cursor-pointer transition-colors duration-200"
                >
                  {category}
                </li>
              ))}
            </ul>
            <button
              onClick={toggleModal}
              className="mt-6 w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all duration-300"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Favorites;
