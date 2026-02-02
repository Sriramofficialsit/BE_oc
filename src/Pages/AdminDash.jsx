import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { QRCodeCanvas } from "qrcode.react";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useAuth } from "../context/AuthContext";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const graphVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
};

const modalVariants = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.4 } },
};

const API_BASE = "http://72.60.219.161:5000/admin";

const AdminDash = () => {
  const { user, logout, isLoading: authLoading } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [totalTickets, setTotalTickets] = useState(0);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [dataLoading, setDataLoading] = useState(true);

  // Staff modal & form states
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== "admin") return;

    const fetchData = async () => {
      setDataLoading(true);
      try {
        // Fetch all payments/tickets
        const ticketsRes = await fetch(`${API_BASE}/tickets`, { credentials: "include" });
        if (!ticketsRes.ok) throw new Error("Failed to fetch tickets");
        const ticketsData = await ticketsRes.json();
        setBookings(ticketsData.data || []);

        // Optional total count
        const countRes = await fetch(`${API_BASE}/tickets/count`, { credentials: "include" });
        if (countRes.ok) {
          const countData = await countRes.json();
          setTotalTickets(countData.totalTickets || ticketsData.data?.length || 0);
        }

        // Staff list
        const staffRes = await fetch(`${API_BASE}/staff`, { credentials: "include" });
        if (!staffRes.ok) throw new Error("Failed to fetch staff");
        const staffData = await staffRes.json();
        setStaffList(staffData.staff || []);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        alert("Failed to load dashboard data. Check console.");
      } finally {
        setDataLoading(false);
      }
    };

    fetchData();
  }, [authLoading, user]);

  const filteredBookings = useMemo(() => {
    if (!startDate && !endDate) return bookings;
    return bookings.filter((b) => {
      const d = new Date(b.createdAt);
      return (!startDate || d >= startDate) && (!endDate || d <= endDate);
    });
  }, [bookings, startDate, endDate]);

  const dailyBookingsData = useMemo(() => {
    const map = {};
    filteredBookings.forEach((b) => {
      const date = new Date(b.createdAt).toISOString().split("T")[0];
      map[date] = (map[date] || 0) + 1;
    });
    return Object.entries(map)
      .map(([date, bookings]) => ({ date, bookings }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredBookings]);

  const incomeData = useMemo(() => {
    const map = {};
    filteredBookings.forEach((b) => {
      const date = new Date(b.createdAt).toISOString().split("T")[0];
      map[date] = (map[date] || 0) + (b.amount || 0);
    });
    return Object.entries(map)
      .map(([date, income]) => ({ date, income }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredBookings]);

  const totalIncome = filteredBookings.reduce((sum, b) => sum + (b.amount || 0), 0);

  // Staff handlers (unchanged from your original)
  const handleAddStaff = async () => {
    if (!newName || !newEmail || !newPassword) {
      alert("Name, email and password are required.");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: newName, email: newEmail, password: newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Add failed");
      setStaffList([...staffList, data.staff || data]);
      setNewName(""); setNewEmail(""); setNewPassword("");
      setIsAddingNew(false);
      alert("Staff added successfully!");
    } catch (err) {
      alert(err.message || "Error adding staff");
    }
  };

  const handleUpdateStaff = async () => {
    if (!editName || !editEmail) {
      alert("Name and email are required.");
      return;
    }
    try {
      const body = { name: editName, email: editEmail };
      if (editPassword.trim()) body.password = editPassword;

      const res = await fetch(`${API_BASE}/update/${editingStaff._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");

      setStaffList(staffList.map(s => s._id === editingStaff._id ? data.staff || data : s));
      setEditingStaff(null);
      setEditName(""); setEditEmail(""); setEditPassword("");
      alert("Staff updated!");
    } catch (err) {
      alert(err.message || "Error updating staff");
    }
  };

  const handleDeleteStaff = async (id) => {
    if (!window.confirm("Delete this staff member?")) return;
    try {
      const res = await fetch(`${API_BASE}/delete/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Delete failed");
      }
      setStaffList(staffList.filter(s => s._id !== id));
      alert("Staff deleted.");
    } catch (err) {
      alert(err.message || "Error deleting staff");
    }
  };

  const startEdit = (staff) => {
    setEditingStaff(staff);
    setEditName(staff.name || "");
    setEditEmail(staff.email || "");
    setEditPassword("");
  };

  const closeModal = () => {
    setIsStaffModalOpen(false);
    setIsAddingNew(false);
    setEditingStaff(null);
    setNewName(""); setNewEmail(""); setNewPassword("");
    setEditName(""); setEditEmail(""); setEditPassword("");
  };

  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-emerald-800 text-xl font-medium">Loading Admin Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-red-700 mb-4">Access Denied</h2>
          <p className="text-gray-700">You don't have admin privileges.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6 md:p-8 font-sans">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-emerald-200"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-800 tracking-tight">
            Frutico Admin Dashboard
          </h1>
          <p className="text-emerald-700 mt-2">Manage tickets, staff & analytics</p>
        </div>

        <div className="flex gap-4 mt-6 md:mt-0">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsStaffModalOpen(true)}
            className="px-6 py-3 bg-emerald-600 text-white rounded-xl shadow-md hover:bg-emerald-700 transition font-semibold"
          >
            Manage Staff
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={logout}
            className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-md hover:bg-red-700 transition font-semibold"
          >
            Logout
          </motion.button>
        </div>
      </motion.header>

      {/* Date Filter */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-emerald-100 mb-10"
      >
        <h3 className="text-xl font-semibold text-emerald-800 mb-5 flex items-center gap-2">
          <span className="text-2xl">📅</span> Filter Bookings by Date
        </h3>
        <div className="flex flex-wrap gap-6 items-end">
          <div>
            <label className="block text-sm text-emerald-700 mb-2 font-medium">From</label>
            <DatePicker
              selected={startDate}
              onChange={setStartDate}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              dateFormat="yyyy-MM-dd"
              className="border border-emerald-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400 w-44"
            />
          </div>
          <div>
            <label className="block text-sm text-emerald-700 mb-2 font-medium">To</label>
            <DatePicker
              selected={endDate}
              onChange={setEndDate}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              dateFormat="yyyy-MM-dd"
              className="border border-emerald-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400 w-44"
            />
          </div>
          <button
            onClick={() => { setStartDate(null); setEndDate(null); }}
            className="px-6 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition shadow-sm"
          >
            Clear Filter
          </button>
        </div>
      </motion.section>

      {/* Bookings Grid – Now shows ALL fields from MongoDB */}
      <motion.section variants={containerVariants} initial="hidden" animate="visible">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-emerald-800">
            All Bookings ({filteredBookings.length})
          </h2>
          <div className="text-lg text-emerald-700">
            Total Revenue: <span className="font-bold">₹{totalIncome.toLocaleString()}</span>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="bg-white/70 p-12 rounded-2xl text-center shadow-md border border-emerald-100">
            <p className="text-xl text-gray-600">No bookings found in the selected period.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map((b) => (
              <motion.div
                key={b._id}
                variants={childVariants}
                whileHover={{ y: -8, boxShadow: "0 20px 30px rgba(0,0,0,0.12)" }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-emerald-100 hover:border-emerald-300 transition-all duration-300"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-5 text-white">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg truncate max-w-[70%]">
                      {b.name || "Visitor"}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        b.status === "paid"
                          ? "bg-green-200 text-green-900"
                          : b.status === "pending"
                          ? "bg-yellow-200 text-yellow-900"
                          : "bg-red-200 text-red-900"
                      }`}
                    >
                      {b.status?.toUpperCase() || "UNKNOWN"}
                    </span>
                  </div>
                  <p className="text-sm opacity-90 mt-1">
                    Ticket ID: {b._id?.toString().slice(-8).toUpperCase()}
                  </p>
                </div>

                {/* Card Body – ALL fields from MongoDB */}
                <div className="p-6 space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-600 block font-medium">Order ID</span>
                      <span className="font-mono text-gray-800">{b.orderId || "—"}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Payment ID</span>
                      <span className="font-mono text-gray-800">{b.paymentId || "—"}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Email</span>
                      <span className="font-medium break-all">{b.email || "—"}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Phone</span>
                      <span className="font-medium">{b.phone || "—"}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Persons</span>
                      <span className="font-medium text-emerald-700">{b.persons || 1}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 block font-medium">Amount</span>
                      <span className="font-bold text-emerald-700">₹{b.amount?.toLocaleString() || "—"}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600 block font-medium">Branch</span>
                      <span className="font-medium">{b.location || "—"}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600 block font-medium">Visit Date (IST)</span>
                      <span className="font-medium">
                        {b.visitDate
                          ? new Date(b.visitDate).toLocaleDateString("en-IN", {
                              timeZone: "Asia/Kolkata",
                              weekday: "long",
                              day: "2-digit",
                              month: "long",
                              year: "numeric",
                            })
                          : "—"}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600 block font-medium">Booked On</span>
                      <span className="font-medium">
                        {new Date(b.createdAt).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* QR & Used Status */}
                  <div className="flex flex-col items-center pt-4 border-t border-gray-100">
                    <QRCodeCanvas value={b._id?.toString() || ""} size={140} level="H" />
                    <p className="text-xs text-gray-500 mt-2">Scan at Frutico counter</p>

                    {b.isUsed && (
                      <div className="mt-4 flex items-center gap-2 bg-green-100 text-green-800 px-5 py-2 rounded-full text-sm font-medium">
                        <span>✓ Ticket Used</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Charts */}
      <motion.section variants={containerVariants} initial="hidden" animate="visible" className="mt-16">
        <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center md:text-left">
          Analytics Overview
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            variants={graphVariants}
            className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-emerald-100"
          >
            <h3 className="text-xl font-semibold text-emerald-800 mb-6 flex items-center gap-2">
              <span className="text-2xl">📊</span> Daily Bookings ({totalTickets} total)
            </h3>
            <ResponsiveContainer width="100%" height={360}>
              <LineChart data={dailyBookingsData}>
                <CartesianGrid strokeDasharray="4 4" stroke="#d1fae5" />
                <XAxis dataKey="date" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 5, stroke: "#10b981", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            variants={graphVariants}
            className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-emerald-100"
          >
            <h3 className="text-xl font-semibold text-emerald-800 mb-6 flex items-center gap-2">
              <span className="text-2xl">💰</span> Daily Revenue (₹{totalIncome.toLocaleString()} total)
            </h3>
            <ResponsiveContainer width="100%" height={360}>
              <LineChart data={incomeData}>
                <CartesianGrid strokeDasharray="4 4" stroke="#d1fae5" />
                <XAxis dataKey="date" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Tooltip formatter={(val) => `₹${val.toLocaleString()}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#059669"
                  strokeWidth={3}
                  dot={{ r: 5, stroke: "#059669", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </motion.section>

      {/* STAFF MODAL – fully restored, unchanged logic */}
      {isStaffModalOpen && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-emerald-800">Manage Staff</h3>
              <button
                onClick={closeModal}
                className="text-3xl text-gray-500 hover:text-gray-800"
              >
                ×
              </button>
            </div>

            {!isAddingNew && !editingStaff && (
              <button
                onClick={() => setIsAddingNew(true)}
                className="mb-6 px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium shadow-sm"
              >
                + Add New Staff
              </button>
            )}

            {isAddingNew && (
              <div className="bg-green-50 p-6 rounded-xl mb-6 border border-green-200">
                <h4 className="text-lg font-semibold text-emerald-800 mb-4">Add New Staff</h4>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full p-3 mb-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full p-3 mb-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full p-3 mb-4 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <div className="flex gap-4">
                  <button
                    onClick={handleAddStaff}
                    className="flex-1 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                  >
                    Create Staff
                  </button>
                  <button
                    onClick={() => setIsAddingNew(false)}
                    className="flex-1 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {editingStaff && (
              <div className="bg-yellow-50 p-6 rounded-xl mb-6 border border-yellow-200">
                <h4 className="text-lg font-semibold text-emerald-800 mb-4">
                  Edit Staff: {editingStaff.name}
                </h4>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full p-3 mb-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full p-3 mb-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <input
                  type="password"
                  placeholder="New password (optional)"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  className="w-full p-3 mb-4 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <div className="flex gap-4">
                  <button
                    onClick={handleUpdateStaff}
                    className="flex-1 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => {
                      setEditingStaff(null);
                      setEditName(""); setEditEmail(""); setEditPassword("");
                    }}
                    className="flex-1 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <h4 className="text-lg font-semibold text-emerald-800 mb-4">
              Current Staff Members ({staffList.length})
            </h4>

            {staffList.length === 0 ? (
              <p className="text-gray-500 italic text-center py-6">No staff members added yet.</p>
            ) : (
              <div className="space-y-4">
                {staffList.map((s) => (
                  <motion.div
                    key={s._id}
                    whileHover={{ backgroundColor: "#f0fdf4" }}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-white border border-emerald-100 rounded-xl gap-4"
                  >
                    <div className="flex-1">
                      <div className="font-semibold text-lg text-gray-800">{s.name}</div>
                      <div className="text-sm text-gray-600 break-all">{s.email}</div>
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => startEdit(s)}
                        disabled={!!editingStaff}
                        className="flex-1 sm:flex-none px-5 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 disabled:opacity-50 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteStaff(s._id)}
                        className="flex-1 sm:flex-none px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            <button
              onClick={closeModal}
              className="mt-8 w-full py-4 bg-gray-700 text-white rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              Close Modal
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDash;