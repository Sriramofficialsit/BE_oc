import React from "react";
import { motion } from "framer-motion";
import logo from "../images/logo.png";
import fb from "../images/fb.png";
import insta from "../images/insta.png";
import call from "../images/call.png";
import email from "../images/mail.png";

const Footer = () => {
  return (
    <footer
      id="contact-us"
      className="flex flex-col md:flex-row items-center justify-between h-auto min-h-[20rem] gap-6 sm:gap-8 md:gap-10 bg-gradient-to-br from-[#8cc23d] to-green-500 shadow-2xl px-6 sm:px-8 md:px-10 py-10 sm:py-12"
    >
      
      <motion.div
        className="flex flex-col gap-4 sm:gap-5"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <img
          src={logo}
          alt="Frutico Logo - Natural Fruit Ice Cream & Dairy"
          className="h-12 sm:h-14 md:h-16"
        />
        <div className="flex gap-4 sm:gap-5">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Frutico on Instagram"
          >
            <motion.img
              src={insta}
              alt="Instagram Icon"
              className="h-6 sm:h-7 md:h-8"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Frutico on Facebook"
          >
            <motion.img
              src={fb}
              alt="Facebook Icon"
              className="h-6 sm:h-7 md:h-8"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </a>
        </div>

        <div className="flex gap-3 items-center">
          <img src={call} alt="Phone Icon" className="h-6 sm:h-7 md:h-8" />
          <p className="text-sm sm:text-base md:text-lg">
            <a href="tel:+918870370349">8870370349 / 54</a>
          </p>
        </div>

        <div className="flex gap-3 items-center">
          <img src={email} alt="Email Icon" className="h-6 sm:h-7 md:h-8" />
          <p className="text-sm sm:text-base md:text-lg">
            <a href="mailto:enquiries@ifrutico.com">enquiries@ifrutico.com</a>
          </p>
        </div>
      </motion.div>

      
      <motion.div
        className="flex flex-col text-center md:text-left"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
      >
        <h2 className="font-berkshire text-2xl sm:text-3xl md:text-4xl mb-3">
          Contact Us
        </h2>
        <address className="not-italic text-sm sm:text-base md:text-lg">
          1/173 Vadugar Street, Karikali - 621210, Musiri (TK), Trichy (DT)
        </address>
        <a
          href="mailto:enquiries@ifrutico.com"
          className="text-sm sm:text-base md:text-lg hover:text-white transition-colors"
        >
          enquiries@ifrutico.com
        </a>
      </motion.div>

      
      <motion.div
        className="flex flex-col text-center md:text-left"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
      >
        <h2 className="font-berkshire text-2xl sm:text-3xl md:text-4xl mb-3">
          Products
        </h2>
        <p className="text-sm sm:text-base md:text-lg">Organic</p>
      </motion.div>
    </footer>
  );
};

export default Footer;
