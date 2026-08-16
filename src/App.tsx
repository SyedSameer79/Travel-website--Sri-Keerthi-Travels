import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { BusinessProvider } from '@/contexts/BusinessContext';
import { TopBar } from '@/components/layout/TopBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { ProtectedRoute, AdminRoute } from '@/components/common/ProtectedRoute';

// Public Pages
import { HomePage } from '@/pages/Home/HomePage';
import { VehiclesPage } from '@/pages/Vehicles/VehiclesPage';
import { VehicleDetailPage } from '@/pages/VehicleDetail/VehicleDetailPage';
import { TempoTravellersPage } from '@/pages/TempoTravellers/TempoTravellersPage';
import { TempoDetailPage } from '@/pages/TempoDetail/TempoDetailPage';
import { ToursPage } from '@/pages/Tours/ToursPage';
import { TourDetailPage } from '@/pages/TourDetail/TourDetailPage';
import { AboutPage } from '@/pages/About/AboutPage';
import { ContactPage } from '@/pages/Contact/ContactPage';
import { FeedbackPage } from '@/pages/Feedback/FeedbackPage';

// Auth Pages
import { LoginPage } from '@/pages/Auth/LoginPage';
import { RegisterPage } from '@/pages/Auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/Auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/Auth/ResetPasswordPage';

// Dashboard Pages
import { CustomerDashboardPage } from '@/pages/Dashboard/CustomerDashboardPage';
import { BookingDetailPage } from '@/pages/Dashboard/BookingDetailPage';
import { ProfilePage } from '@/pages/Dashboard/ProfilePage';
import { CustomerFeedbackPage } from '@/pages/Dashboard/CustomerFeedbackPage';

// Admin Pages
import { AdminDashboardPage } from '@/pages/Admin/AdminDashboardPage';
import { AdminBookingsPage } from '@/pages/Admin/AdminBookingsPage';
import { AdminVehiclesPage } from '@/pages/Admin/AdminVehiclesPage';
import { AdminTempoPage } from '@/pages/Admin/AdminTempoPage';
import { AdminToursPage } from '@/pages/Admin/AdminToursPage';
import { AdminFeedbackPage } from '@/pages/Admin/AdminFeedbackPage';
import { AdminEnquiriesPage } from '@/pages/Admin/AdminEnquiriesPage';
import { AdminSettingsPage } from '@/pages/Admin/AdminSettingsPage';

// Scroll to top helper on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Layout wrapper for non-admin pages
const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      <TopBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BusinessProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* PUBLIC & CUSTOMER ROUTES */}
            <Route
              path="/"
              element={
                <MainLayout>
                  <HomePage />
                </MainLayout>
              }
            />
            <Route
              path="/vehicles"
              element={
                <MainLayout>
                  <VehiclesPage />
                </MainLayout>
              }
            />
            <Route
              path="/vehicles/:id"
              element={
                <MainLayout>
                  <VehicleDetailPage />
                </MainLayout>
              }
            />
            <Route
              path="/tempo-travellers"
              element={
                <MainLayout>
                  <TempoTravellersPage />
                </MainLayout>
              }
            />
            <Route
              path="/tempo-travellers/:id"
              element={
                <MainLayout>
                  <TempoDetailPage />
                </MainLayout>
              }
            />
            <Route
              path="/tours"
              element={
                <MainLayout>
                  <ToursPage />
                </MainLayout>
              }
            />
            <Route
              path="/tours/:id"
              element={
                <MainLayout>
                  <TourDetailPage />
                </MainLayout>
              }
            />
            <Route
              path="/about"
              element={
                <MainLayout>
                  <AboutPage />
                </MainLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <MainLayout>
                  <ContactPage />
                </MainLayout>
              }
            />
            <Route
              path="/feedback"
              element={
                <MainLayout>
                  <FeedbackPage />
                </MainLayout>
              }
            />

            {/* AUTH ROUTES */}
            <Route
              path="/login"
              element={
                <MainLayout>
                  <LoginPage />
                </MainLayout>
              }
            />
            <Route
              path="/register"
              element={
                <MainLayout>
                  <RegisterPage />
                </MainLayout>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <MainLayout>
                  <ForgotPasswordPage />
                </MainLayout>
              }
            />
            <Route
              path="/reset-password"
              element={
                <MainLayout>
                  <ResetPasswordPage />
                </MainLayout>
              }
            />

            {/* CUSTOMER DASHBOARD (PROTECTED) */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <CustomerDashboardPage />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/bookings"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <CustomerDashboardPage />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/bookings/:id"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <BookingDetailPage />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/profile"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <ProfilePage />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/feedback"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <CustomerFeedbackPage />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            {/* ADMIN ROUTES (PROTECTED BY ADMIN ROLE & DATABASE) */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboardPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <AdminRoute>
                  <AdminBookingsPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/vehicles"
              element={
                <AdminRoute>
                  <AdminVehiclesPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/tempo-travellers"
              element={
                <AdminRoute>
                  <AdminTempoPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/tours"
              element={
                <AdminRoute>
                  <AdminToursPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/feedback"
              element={
                <AdminRoute>
                  <AdminFeedbackPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/enquiries"
              element={
                <AdminRoute>
                  <AdminEnquiriesPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <AdminRoute>
                  <AdminSettingsPage />
                </AdminRoute>
              }
            />

            {/* 404 CATCH-ALL */}
            <Route
              path="*"
              element={
                <MainLayout>
                  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <h2 className="text-4xl font-black text-navy-950">404 — Page Not Found</h2>
                    <p className="text-sm text-slate-500 max-w-md">
                      The travel route or page you are looking for does not exist or has been relocated.
                    </p>
                    <a
                      href="/"
                      className="inline-block bg-navy-950 text-gold-400 font-bold px-6 py-2.5 rounded-xl text-sm"
                    >
                      Return to Sri Keerthi Travels Home
                    </a>
                  </div>
                </MainLayout>
              }
            />
          </Routes>
        </Router>
      </BusinessProvider>
    </AuthProvider>
  );
};

export default App;
