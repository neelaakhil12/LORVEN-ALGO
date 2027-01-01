import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DhanProvider } from './context/DhanContext';
import { PublicLayout } from './components/PublicLayout';
import { DashboardLayout } from './components/DashboardLayout';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { StrategiesPage } from './pages/StrategiesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { BlogsPage } from './pages/resources/BlogsPage';
import { VideoTutorialsPage } from './pages/resources/VideoTutorialsPage';
import { GuidesPage } from './pages/resources/GuidesPage';
import { FaqsPage } from './pages/resources/FaqsPage';
import { DownloadsPage } from './pages/resources/DownloadsPage';
import { AnnouncementsPage } from './pages/resources/AnnouncementsPage';
import { LoginPage } from './pages/LoginPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { SubscriptionPage } from './pages/dashboard/SubscriptionPage';
import { ConnectBrokerPage } from './pages/dashboard/ConnectBrokerPage';
import { OrdersPage } from './pages/dashboard/OrdersPage';
import { PaymentHistoryPage } from './pages/dashboard/PaymentHistoryPage';
import { SupportPage } from './pages/dashboard/SupportPage';
import { SettingsPage } from './pages/dashboard/SettingsPage';
import { ProfilePage } from './pages/dashboard/ProfilePage';

export default function App() {
  return (
    <DhanProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Marketing & Resources Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/strategies" element={<StrategiesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/resources/blogs" element={<BlogsPage />} />
            <Route path="/resources/videos" element={<VideoTutorialsPage />} />
            <Route path="/resources/guides" element={<GuidesPage />} />
            <Route path="/resources/faqs" element={<FaqsPage />} />
            <Route path="/resources/downloads" element={<DownloadsPage />} />
            <Route path="/resources/announcements" element={<AnnouncementsPage />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminLoginPage />} />

          {/* Authenticated User Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="subscription" element={<SubscriptionPage />} />
            <Route path="connect-broker" element={<ConnectBrokerPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="payments" element={<PaymentHistoryPage />} />
            <Route path="support" element={<SupportPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DhanProvider>
  );
}
