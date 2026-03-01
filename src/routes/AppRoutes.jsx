import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import ManagerDashboard from "../pages/manager/Dashboard";
import AgencyDashboard from "../pages/agency/Dashboard";
import AdvisorDashboard from "../pages/advisor/Dashboard";
import CustomerDashboard from "../pages/customer/Dashboard";
import Landing from "../pages/Landing";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AppRoutes = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<Landing initialSection="about" />} />
        <Route path="/services" element={<Landing initialSection="services" />} />
        <Route path="/contact" element={<Landing initialSection="contact" />} />
        <Route path="/login" element={<Login />} />

        <Route path="/manager/dashboard" element={<ManagerDashboard />} />
        <Route path="/agency/dashboard" element={<AgencyDashboard />} />
        <Route path="/advisor/dashboard" element={<AdvisorDashboard />} />
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
      </Routes>
      <Footer />
    </>
  );
};

export default AppRoutes;