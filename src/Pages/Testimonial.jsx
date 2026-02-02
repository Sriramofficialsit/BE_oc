import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet";
import Marquee from "react-fast-marquee";
import Testicard from "../Components/Testicard";
import a from "../images/man.png";
import b from "../images/wom.png";

const Testimonial = () => {
  const Data = [
    {
      img: a,
      name: "Aswin",
      des: "Frutico ice creams are a perfect blend of taste and health. It’s like eating real fruits in a frozen form. Truly natural and delicious!",
    },
    {
      img: b,
      name: "Kiren",
      des: "Frutico ice creams are a perfect blend of taste and health. It’s like eating real fruits in a frozen form. Truly natural and delicious!",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 bg-gradient-to-br from-yellow-200 to-gray-400">
      <Helmet>
        <title>Frutico Customer Testimonials - Natural Ice Cream Lovers</title>
        <meta
          name="description"
          content="Hear what our customers say about Frutico's natural ice creams. Enjoy real fruit flavors and premium ingredients loved by ice cream enthusiasts."
        />
        <meta
          name="keywords"
          content="Frutico, ice cream testimonials, natural ice cream reviews, fruit ice cream, customer feedback"
        />
        <meta property="og:title" content="Frutico Customer Testimonials" />
        <meta
          property="og:description"
          content="Hear what our customers say about Frutico's natural ice creams made from premium fruits and ingredients."
        />
        <meta
          property="og:image"
          content="https://www.ifrutico.com/images/man.png"
        />
        <meta
          property="og:url"
          content="https://www.ifrutico.com/#testimonial"
        />
        <link rel="canonical" href="https://www.ifrutico.com/#testimonial" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Frutico Customer Testimonials",
            description:
              "Customer testimonials for Frutico's natural ice creams made from fresh fruits and premium ingredients.",
            url: "https://www.ifrutico.com/#testimonial",
          })}
        </script>
      </Helmet>

      <motion.div
        className="font-berkshire text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center text-gray-900 mb-8 sm:mb-10"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Hear from Our Happy <br />
        <span className="text-green-600">Ice Cream</span> Lovers
      </motion.div>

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
            <div className="flex gap-4 sm:gap-6">
              {Data.map((curr, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Testicard name={curr.name} des={curr.des} img={curr.img} />
                </motion.div>
              ))}
            </div>
          </Marquee>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Testimonial;
