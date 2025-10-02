import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import MyBookingsDashboard from './pages/my-bookings-dashboard';
import TempleAdminDashboard from './pages/temple-admin-dashboard';
import AuthorityControlCenter from './pages/authority-control-center';
import TempleDetailsBooking from './pages/temple-details-booking';
import TempleDiscoveryHome from './pages/temple-discovery-home';
import UserAuthentication from './pages/user-authentication';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<TempleDiscoveryHome />} />
        <Route path="/my-bookings-dashboard" element={<MyBookingsDashboard />} />
        <Route path="/temple-admin-dashboard" element={<TempleAdminDashboard />} />
        <Route path="/authority-control-center" element={<AuthorityControlCenter />} />
        <Route path="/temple-details-booking" element={<TempleDetailsBooking />} />
        <Route path="/temple-discovery-home" element={<TempleDiscoveryHome />} />
        <Route path="/user-authentication" element={<UserAuthentication />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
