import React from "react";
import { Helmet } from "react-helmet";

const Card1 = ({ img, name, price, ratings, des }) => {
  const ratingValue = parseFloat(ratings) || 0;

  return (
    <article
      className="flex flex-col gap-3 border-2 rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-md hover:shadow-xl bg-white w-[18rem] h-[18rem] overflow-hidden"
      itemScope
      itemType="https://schema.org/Product"
    >
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: name,
            image: img,
            description: des,
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: ratingValue,
              bestRating: "5",
              worstRating: "1",
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: price,
              availability: "https://schema.org/InStock",
            },
          })}
        </script>
      </Helmet>

      <figure className="w-[16rem] h-[10rem] overflow-hidden">
        <img
          src={img}
          alt={`${name} - Natural fruit ice cream or dairy product`}
          className="w-full h-full object-cover rounded-md border-2"
          loading="lazy"
          itemProp="image"
        />
      </figure>

      <div className="flex flex-col gap-2 sm:gap-3 p-1 overflow-hidden">
        <header className="flex items-center justify-between text-wrap">
          <h1
            className="font-berkshire text-sm sm:text-base md:text-lg line-clamp-1"
            itemProp="name"
          >
            {name}
          </h1>
          <div
            className="flex items-center gap-1 sm:gap-2"
            itemProp="aggregateRating"
            itemScope
            itemType="https://schema.org/AggregateRating"
            aria-label={`Rated ${ratings} out of 5`}
          >
            <meta itemProp="ratingValue" content={ratings} />
            <meta itemProp="bestRating" content="5" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="yellow"
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                clipRule="evenodd"
              />
            </svg>
            <span
              className="text-xs sm:text-sm md:text-base"
              itemProp="ratingValue"
            >
              {ratings}/5
            </span>
          </div>
        </header>

        <p
          className="text-gray-600 font-bellota text-xs sm:text-sm md:text-base line-clamp-2"
          itemProp="description"
        >
          {des}
        </p>

        <footer className="flex items-center justify-between">
          <p
            className="text-xs sm:text-sm md:text-base"
            itemProp="offers"
            itemScope
            itemType="https://schema.org/Offer"
          >
            ₹<span itemProp="price">{price}</span>
          </p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 sm:w-5 sm:h-5 md:w-6 md:h-6 hover:bg-green-100 rounded-full p-1 transition-colors duration-200"
            aria-label="Add to cart"
            role="button"
          >
            <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
          </svg>
        </footer>
      </div>
    </article>
  );
};

export default Card1;
