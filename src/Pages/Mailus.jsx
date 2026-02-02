import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import deal from "../images/dealer.png";

const Mailus = () => {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    email: "",
    contact: "",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, location, email, contact } = formData;

    if (!/^[0-9]{10}$/.test(contact)) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    const message = `New Dealership Enquiry for Frutico\n\n---------------------------------\nName: ${name}\nLocation: ${location}\nEmail: ${email}\nContact: ${contact}`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=918248402704&text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");

    setFormData({ name: "", location: "", email: "", contact: "" });
    setSuccessMessage("Enquiry sent successfully via WhatsApp!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
    }),
  };

  return (
    <div
      id="dealership"
      className="min-h-screen flex flex-col items-center justify-center py-8 sm:py-12 md:py-16 bg-gradient-to-br from-[#FDF5C9] to-[#C2F2D0]"
    >
      {/* ✅ SEO Helmet */}
      <Helmet>
        <title>Frutico Dealership - Ice Cream Dealers South India</title>
        <meta
          name="description"
          content="Join Frutico as a dealer in South India. Enquire about exclusive dealerships for our natural fruit ice creams and dairy products via WhatsApp."
        />
        <meta
          name="keywords"
          content="ice cream dealers South India, natural fruit ice cream, Kolli Hills ice cream, Vigneshwara Agro Products, dairy products in Tamil Nadu"
        />
        <meta
          property="og:title"
          content="Frutico Dealership - South India Opportunities"
        />
        <meta
          property="og:description"
          content="Become a Frutico dealer for premium, natural fruit ice creams made with Kolli Hills fruits. Contact us via WhatsApp."
        />
        <meta
          property="og:image"
          content="https://www.ifrutico.com/images/dealer.png"
        />
        <meta
          property="og:url"
          content="https://www.ifrutico.com/#dealership"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Frutico Dealership",
            description:
              "Join Frutico as a dealer for natural fruit ice creams and organic dairy products in South India.",
            url: "https://www.ifrutico.com/#dealership",
          })}
        </script>
      </Helmet>

      <motion.div
        className="font-berkshire text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center text-gray-900 mb-6 sm:mb-8 md:mb-10"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        Enquire for{" "}
        <span className="text-emerald-700">Exclusive Dealership</span>
      </motion.div>

      <div className="flex flex-col items-center w-full max-w-sm sm:max-w-md lg:max-w-lg gap-4 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <motion.img
            src={deal}
            alt="Frutico Dealership - Natural Fruit Ice Cream South India"
            className="w-[40vh] h-[30vh] rounded-lg shadow-md shadow-black"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
          />
        </motion.div>

        <motion.div
          className="w-full flex flex-col items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-xs sm:max-w-md lg:max-w-lg space-y-3 p-4 bg-white rounded-lg shadow-md"
          >
            {/** Name **/}
            <motion.div
              custom={0}
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <label
                htmlFor="name"
                className="block text-xs lg:text-sm font-bellota text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 lg:py-3 border rounded-md text-sm lg:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="Your Name"
              />
            </motion.div>

            {/** Location **/}
            <motion.div
              custom={1}
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <label
                htmlFor="location"
                className="block text-xs lg:text-sm font-bellota text-gray-700"
              >
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 lg:py-3 border rounded-md text-sm lg:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="Your City, State"
              />
            </motion.div>

            {/** Email **/}
            <motion.div
              custom={2}
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <label
                htmlFor="email"
                className="block text-xs lg:text-sm font-bellota text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 lg:py-3 border rounded-md text-sm lg:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="your.email@example.com"
              />
            </motion.div>

            {/** Contact **/}
            <motion.div
              custom={3}
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <label
                htmlFor="contact"
                className="block text-xs lg:text-sm font-bellota text-gray-700"
              >
                Contact Number
              </label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                required
                pattern="[0-9]{10}"
                className="w-full px-3 py-2 lg:py-3 border rounded-md text-sm lg:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="10-digit phone number"
              />
            </motion.div>

            {/** Error & Success Messages **/}
            {errorMessage && (
              <motion.div
                className="text-red-600 text-xs lg:text-sm font-bellota"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {errorMessage}
              </motion.div>
            )}
            {successMessage && (
              <motion.div
                className="text-emerald-600 text-xs lg:text-sm font-bellota"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {successMessage}
              </motion.div>
            )}

            {/** Submit Button **/}
            <motion.button
              type="submit"
              className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white px-3 py-2 lg:py-3 rounded-md hover:bg-emerald-700 hover:shadow-lg transition-all duration-300 text-sm lg:text-base font-bellota"
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Send via WhatsApp
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-4 h-4"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </motion.svg>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Mailus;
