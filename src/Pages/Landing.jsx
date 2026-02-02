import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import Lottie from "lottie-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import confetti from "../lottie/confetti.json";
import side from "../images/side.png";

const PRICE_PER_PERSON = 1;
const API_BASE = "http://72.60.219.161:5000/api";

// Helper to get YYYY-MM-DD in local date (no timezone shift)
const formatDateYYYYMMDD = (date) => {
  if (!date) return "";
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const Landing = () => {
  const [model, setModel] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    persons: 1,
    location: "",
    visitDate: null,
  });

  const [availability, setAvailability] = React.useState(null);
  const [loadingAvailability, setLoadingAvailability] = React.useState(false);
  const [availabilityError, setAvailabilityError] = React.useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDateChange = (date) => {
    setForm({ ...form, visitDate: date });
  };

  const totalAmount = Number(form.persons) * PRICE_PER_PERSON;

  React.useEffect(() => {
    const checkAvailability = async () => {
      if (!form.location || !form.visitDate) {
        setAvailability(null);
        setAvailabilityError("");
        return;
      }

      setLoadingAvailability(true);
      setAvailabilityError("");

      // FIXED: use local YYYY-MM-DD without toISOString()
      const dateStr = formatDateYYYYMMDD(form.visitDate);

      const url = `${API_BASE}/availability?location=${encodeURIComponent(
        form.location
      )}&visitDate=${dateStr}`;

      console.log("Checking availability →", url);

      try {
        const res = await fetch(url);

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Server responded with ${res.status}`);
        }

        const data = await res.json();
        setAvailability(data);

        if (data.remaining < form.persons) {
          setAvailabilityError(
            data.remaining === 0
              ? "No tickets left for this date and branch."
              : `Only ${data.remaining} ticket${
                  data.remaining === 1 ? "" : "s"
                } left — you selected ${form.persons}.`
          );
        } else {
          setAvailabilityError("");
        }
      } catch (err) {
        console.error("Availability fetch failed:", err);
        setAvailabilityError("Could not check availability. Please try again later.");
        setAvailability(null);
      } finally {
        setLoadingAvailability(false);
      }
    };

    checkAvailability();
  }, [form.location, form.visitDate, form.persons]);

  const payNow = async () => {
    if (!form.name || !form.email || !form.phone || !form.location || !form.visitDate) {
      alert("Please fill all required fields including visit date");
      return;
    }

    if (availabilityError) {
      alert(availabilityError);
      return;
    }

    if (availability && availability.remaining < form.persons) {
      alert(`Not enough tickets available (only ${availability.remaining} left)`);
      return;
    }

    // FIXED: use local YYYY-MM-DD without toISOString()
    const formattedDate = formatDateYYYYMMDD(form.visitDate);

    try {
      const res = await fetch(`${API_BASE}/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          persons: Number(form.persons),
          location: form.location,
          visitDate: formattedDate,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Booking failed. Please try again.");
        return;
      }

      if (!data.orderId) {
        alert("Order creation failed. Please try again.");
        return;
      }

      const options = {
        key: data.key,
        amount: data.amount,
        currency: "INR",
        order_id: data.orderId,
        name: "Frutico",
        description: "Unlimited Ice Cream Offer",
        handler: function () {
          alert("Payment successful 🎉\nYour ticket will be sent to your email shortly.");
          setModel(false);
          setForm({
            name: "",
            email: "",
            phone: "",
            persons: 1,
            location: "",
            visitDate: null,
          });
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#16a34a" },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (err) {
      console.error("Payment initiation error:", err);
      alert("Something went wrong. Please check your internet and try again.");
    }
  };

  const canPay =
    !loadingAvailability &&
    availability &&
    availability.remaining >= form.persons &&
    !availabilityError &&
    form.name &&
    form.email &&
    form.phone &&
    form.location &&
    form.visitDate;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-300 to-yellow-200 relative overflow-hidden">
      <Helmet>
        <title>Frutico - Natural Fruit Ice Cream</title>
      </Helmet>

      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <Lottie animationData={confetti} loop autoplay />
      </div>

      {model && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md relative shadow-2xl">
            <button
              onClick={() => setModel(false)}
              className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-gray-800"
            >
              ×
            </button>

            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-green-800">
              Grab Your Unlimited Offer 🎉
            </h2>

            <div className="space-y-4">
              <input
                name="name"
                placeholder="Full Name *"
                value={form.name}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <select
                name="persons"
                value={form.persons}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value={1}>1 Person</option>
                <option value={2}>2 Persons</option>
                <option value={3}>3 Persons</option>
                <option value={4}>4 Persons</option>
              </select>

              <select
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select Branch *</option>
                <option value="annanagar">Annanagar Ulavar Santhai</option>
                <option value="kulithalai">Kulithalai</option>
              </select>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Visit Date * (shown in Indian time)
                </label>
                <DatePicker
                  selected={form.visitDate}
                  onChange={handleDateChange}
                  dateFormat="dd/MM/yyyy"
                  minDate={new Date(2026, 1, 10)}
                  maxDate={new Date(2026, 2, 10)}
                  placeholderText="Select date"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="mt-3 text-sm min-h-[1.5rem]">
                {loadingAvailability && (
                  <p className="text-gray-600">Checking real-time availability...</p>
                )}

                {availabilityError && (
                  <p className="text-red-600 font-medium">{availabilityError}</p>
                )}

                {availability && !loadingAvailability && !availabilityError && (
                  <p
                    className={`font-medium ${
                      availability.remaining <= 5 ? "text-orange-600" : "text-green-700"
                    }`}
                  >
                    {availability.remaining} ticket{availability.remaining === 1 ? "" : "s"}{" "}
                    available for{" "}
                    {form.visitDate?.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    {availability.remaining <= 5 && "  (limited – book quickly!)"}
                  </p>
                )}
              </div>

              <button
                onClick={payNow}
                disabled={!canPay || loadingAvailability}
                className={`w-full py-4 rounded-xl text-lg font-bold transition mt-2 ${
                  canPay
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-gray-400 text-gray-200 cursor-not-allowed"
                }`}
              >
                Pay ₹{totalAmount}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* The rest of your JSX remains 100% unchanged */}
      <div className="relative z-10 max-w-7xl w-full px-6 py-16 md:py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 text-center lg:text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
            Unlimited Scoops for just <span className="text-green-700">₹1</span>/person
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-800">
            Real fruits · Village fresh milk · Pure happiness
          </p>

          <button
            onClick={() => setModel(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-full text-xl font-bold shadow-lg transition transform hover:scale-105 mb-8"
          >
            Claim The Offer Now
          </button>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="https://maps.app.goo.gl/DGArAJELjnvbCRKY8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-green-700 border-2 border-green-600 px-7 py-4 rounded-full font-semibold hover:bg-green-50 transition shadow-md text-base md:text-lg"
            >
              📍 Annanagar Ulavar Santhai
            </a>

            <a
              href="https://maps.app.goo.gl/4q3crUs2zk7zVATU6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-green-700 border-2 border-green-600 px-7 py-4 rounded-full font-semibold hover:bg-green-50 transition shadow-md text-base md:text-lg"
            >
              📍 Kulithalai
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:w-1/2 flex justify-center"
        >
          <img
            src={side}
            className="max-w-xs sm:max-w-sm md:max-w-lg w-full drop-shadow-2xl"
            alt="Frutico Natural Fruit Ice Cream"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;