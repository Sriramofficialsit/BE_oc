import React from "react";
import { Routes, Route, useParams, useNavigate } from "react-router-dom";
import Off from "./Pages/Off";
import Admin from "./Pages/Admin";
import AdminDash from "./Pages/AdminDash";
import StaffDash from "./Pages/StaffDash";
import ProtectedRoute from "./Components/ProtectedRoute";

const TicketRedirect = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  React.useEffect(() => {
    navigate(`/staff?redirect=/ticket/${id}`);
  }, [navigate, id]);

  return <div>Redirecting...</div>;
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Off />} />
      <Route path="/log" element={<Admin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDash />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <StaffDash />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ticket/:id"
        element={
         
            <TicketRedirect />
          
        }
      />
      <Route path="*" element={<Off />} />
    </Routes>
  );
};

export default App;