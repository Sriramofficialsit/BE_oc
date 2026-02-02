import React, { useEffect, useState, useMemo } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";           // ← ADDED

/* Motion Variants – kept & slightly refined */
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const modalVariants = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.3 } },
  exit: { scale: 0.85, opacity: 0, transition: { duration: 0.2 } },
};

const API_BASE = "http://72.60.219.161:5000";

const StaffDash = () => {
  const { user, logout, isLoading: authLoading } = useAuth();
  const location = useLocation();                                 // ← ADDED

  const [tickets, setTickets] = useState([]);
  const [searchQR, setSearchQR] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);

  // Extract redirect ticket ID from URL if present
  const urlRedirectTicket = new URLSearchParams(location.search).get("redirect");

  useEffect(() => {
    if (authLoading) return;
    if (!user || !["staff", "admin"].includes(user.role)) {
      return;
    }

    fetchTickets();
  }, [authLoading, user]);

  const fetchTickets = async () => {
    setDataLoading(true);
    try {
      const res = await fetch(`${API_BASE}/admin/tickets`, {
        credentials: "include",
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      setTickets(data.data || []);
    } catch (err) {
      console.error("Failed to load tickets:", err);
      alert("Could not load tickets. Please try again.");
    } finally {
      setDataLoading(false);
    }
  };

  const confirmRedeem = async () => {
    if (!selectedTicket) return;

    try {
      const res = await fetch(
        `${API_BASE}/admin/tickets/redeem/${selectedTicket._id}`,
        {
          method: "PUT",
          credentials: "include",
        }
      );

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Redeem failed");
      }

      setShowModal(false);
      setSelectedTicket(null);
      await fetchTickets(); // refresh list
      alert("Ticket redeemed successfully!");
    } catch (err) {
      alert(err.message || "Failed to redeem ticket");
    }
  };

  // ────────────────────────────────────────────────────────────────
  // Updated filtering logic – supports direct ticket link priority
  // ────────────────────────────────────────────────────────────────
  const filteredTickets = useMemo(() => {
    let result = tickets;

    // Priority 1: If came from ?redirect=/ticket/xxxx → show ONLY that ticket
    if (urlRedirectTicket?.startsWith("/ticket/")) {
      const targetId = urlRedirectTicket.replace("/ticket/", "").trim();
      if (targetId) {
        result = tickets.filter((t) => t._id === targetId);
      }
    }
    // Priority 2: Normal search (only if no redirect)
    else if (searchQR.trim()) {
      const q = searchQR.toLowerCase().trim();
      result = tickets.filter(
        (t) =>
          t._id?.toLowerCase().includes(q) ||
          t.qrCode?.toLowerCase().includes(q)
      );
    }
    // Otherwise → show all tickets

    return result;
  }, [tickets, searchQR, urlRedirectTicket]);

  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-5"></div>
          <p className="text-emerald-800 font-medium text-xl">Loading tickets...</p>
        </div>
      </div>
    );
  }

  if (!user || !["staff", "admin"].includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-10 bg-white rounded-2xl shadow-xl max-w-md">
          <h2 className="text-3xl font-bold text-red-700 mb-4">Access Denied</h2>
          <p className="text-gray-700 text-lg">This dashboard is for staff and admin users only.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 p-6 md:p-8">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-center mb-10 pb-6 border-b border-emerald-200"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-800 tracking-tight">
          Staff Dashboard
        </h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={logout}
          className="mt-4 sm:mt-0 px-8 py-3 bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:bg-red-700 transition"
        >
          Logout
        </motion.button>
      </motion.header>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <input
          value={searchQR}
          onChange={(e) => setSearchQR(e.target.value.trim())}
          placeholder="Search by Ticket ID..."
          className="w-full p-5 text-lg border-2 border-emerald-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 shadow-md transition"
        />
      </div>

      {/* Tickets Grid */}
      {filteredTickets.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-emerald-100"
        >
          <p className="text-xl text-emerald-700 font-medium">
            {urlRedirectTicket?.startsWith("/ticket/")
              ? "Ticket from link not found in your list"
              : searchQR
              ? "No matching tickets found"
              : "No tickets available at the moment"}
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTickets.map((t) => {
            const isUsed = !!t.isUsed;
            return (
              <motion.div
                key={t._id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                className="bg-white rounded-2xl shadow-xl border border-emerald-100 overflow-hidden flex flex-col transition-all duration-300 hover:border-emerald-400"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white">
                  <h3 className="text-xl font-bold truncate">
                    {t.name || t.customerName || "Visitor"}
                  </h3>
                  <p className="text-sm opacity-90 mt-1">
                    Ticket: {t._id?.toString().slice(-8).toUpperCase()}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 block font-medium">Email</span>
                      <span className="font-medium break-all">{t.email || "—"}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Phone</span>
                      <span className="font-medium">{t.phone || "—"}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Persons</span>
                      <span className="font-bold text-emerald-700">{t.persons || t.noOfPersons || 1}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Amount</span>
                      <span className="font-bold text-emerald-700">
                        ₹{(t.amount || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="flex justify-center my-6">
                    <div className="p-4 bg-white rounded-xl shadow-inner border border-emerald-200">
                      <QRCodeCanvas
                        value={t._id}
                        size={160}
                        level="H"
                      />
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex justify-center">
                    <span
                      className={`inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold ${
                        isUsed
                          ? "bg-red-100 text-red-800 border border-red-200"
                          : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                      }`}
                    >
                      {isUsed ? "✓ Used" : "Active – Ready to Redeem"}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-6 bg-gray-50 border-t border-gray-100">
                  <button
                    disabled={isUsed}
                    onClick={() => {
                      setSelectedTicket(t);
                      setShowModal(true);
                    }}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-md ${
                      isUsed
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 hover:shadow-lg"
                    }`}
                  >
                    {isUsed ? "Already Redeemed" : "Redeem Ticket"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Redeem Confirmation Modal */}
      <AnimatePresence>
        {showModal && selectedTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-emerald-100"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-3xl font-bold text-emerald-800 mb-6 text-center">
                Confirm Ticket Redemption
              </h3>

              <div className="text-center mb-8 space-y-3">
                <p className="text-lg text-gray-700">
                  Are you sure you want to redeem this ticket for
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {selectedTicket.name || "the customer"}?
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  This action cannot be undone.
                </p>
              </div>

              <div className="flex gap-5">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-2xl font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmRedeem}
                  className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold transition shadow-md"
                >
                  Confirm Redeem
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StaffDash;