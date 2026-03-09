import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import AdminLayout from "./layouts/AdminLayout";
import CaretakerLayout from "./layouts/CaretakerLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CaretakersPage from "./pages/CaretakersPage";
import BookingPage from "./pages/BookingPage";
import CheckoutPage from "./pages/CheckoutPage";
import BookingsPage from "./pages/BookingsPage";
import CaretakerHomePage from "./pages/CaretakerHomePage";
import CaretakerProfileForm from "./pages/CaretakerProfileForm";
import CaretakerServicesPage from "./pages/CaretakerServicesPage";
import CaretakerHistoryPage from "./pages/CaretakerHistoryPage";
import AdminHomePage from "./pages/admin/AdminHomePage";
import CaregiverApprovalsPage from "./pages/admin/CaregiverApprovalsPage";
import CaretakerRequestsPage from "./pages/admin/CaretakerRequestsPage";

const App = () => (
  <BrowserRouter>
    <Routes>
      {/* Auth — standalone, no sidebar */}
      <Route path="/login" element={<LoginPage />} />

      {/* Admin portal — admin sidebar */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminHomePage />} />
        <Route path="approvals" element={<CaregiverApprovalsPage />} />
        <Route path="requests" element={<CaretakerRequestsPage />} />
      </Route>

      {/* Caretaker portal — caretaker sidebar */}
      <Route path="/caretaker" element={<CaretakerLayout />}>
        <Route index element={<CaretakerHomePage />} />
        <Route path="profile-form" element={<CaretakerProfileForm />} />
        <Route path="services" element={<CaretakerServicesPage />} />
        <Route path="history" element={<CaretakerHistoryPage />} />
      </Route>

      {/* Main app — user sidebar always shown */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="services/book" element={<CaretakersPage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="bookings" element={<BookingsPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
