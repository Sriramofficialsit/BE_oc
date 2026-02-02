import React from "react";
import { Helmet } from "react-helmet";
import Nav from "../Components/Nav";
import Landing from "../Pages/Landing";
import Promote from "../Pages/Promote";
import Favorites from "../Pages/Favorites";
import Categories from "../Pages/Categories";
import Testimonial from "../Pages/Testimonial";
import Aboutus from "../Pages/Aboutus";
import Mailus from "../Pages/Mailus";
import Footer from "../Pages/Footer";

const Off = () => {
  return (
    <div className="scroll-smooth bg-gray-50">
      <Helmet>
        <title>Frutico - Natural Fruit Ice Cream & Dairy Products</title>
        <meta
          name="description"
          content="Discover Frutico by Vigneshwara Agro Products, offering natural fruit ice cream, premium ice cream, and dairy products made with Kolli Hills and Nilgiri fruits, fresh milk, and sulphur-free sugar. Join our network of ice cream dealers in South India."
        />
        <meta
          name="keywords"
          content="natural fruit ice cream, real fruit ice cream, premium ice cream, healthy ice cream, dairy ice cream, fresh fruit ice cream, 100% natural ice cream, sulphur-free sugar ice cream, Kolli Hills ice cream, Nilgiri fruit ice cream, Kolli Hills fruits, Nilgiri fruits, South India dairy brand, dairy products in Tamil Nadu, natural ice cream South India, fresh milk suppliers South India, ice cream dealers South India, fruit juice distributors South India, dairy farming since 2007, Vigneshwara Agro Products"
        />
        <meta
          property="og:title"
          content="Frutico - Premium Natural Fruit Ice Cream & Dairy Products"
        />
        <meta
          property="og:description"
          content="Frutico offers 100% natural ice cream and dairy products made with handpicked Kolli Hills and Nilgiri fruits, fresh milk, and premium dry fruits. Explore our chemical-free, healthy ice creams and join our dealership network in South India."
        />
        <meta
          property="og:image"
          content="https://www.ifrutico.com/images/side.png"
        />
        <meta property="og:url" content="https://www.ifrutico.com" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Vigneshwara Agro Products" />
        <link rel="canonical" href="https://www.ifrutico.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Frutico by Vigneshwara Agro Products",
            url: "https://www.ifrutico.com",
            logo: "https://www.ifrutico.com/images/logo.png",
            description:
              "Frutico specializes in natural fruit ice cream, premium dairy products, and fresh fruit juices made with handpicked Kolli Hills and Nilgiri fruits, sulphur-free sugar, and farm-fresh milk. Operating since 2007, we are a trusted South India dairy brand seeking ice cream and juice distributors.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "1/173 Vadugar Street, Karikali",
              addressLocality: "Musiri",
              addressRegion: "Tamil Nadu",
              postalCode: "621210",
              addressCountry: "India",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+918870370349",
              contactType: "Customer Service",
              email: "enquiries@ifrutico.com",
            },
            sameAs: [
              "https://www.instagram.com/frutico",
              "https://www.facebook.com/frutico",
            ],
          })}
        </script>
      </Helmet>
      <Nav />
      <Landing />
      <Promote />
      <Favorites />
      <Categories />
      <Testimonial />
      <Aboutus />
      <Mailus />
      <Footer />
    </div>
  );
};

export default Off;
