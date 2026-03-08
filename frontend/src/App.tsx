import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CaretakersPage from "./pages/CaretakersPage";
import BookingPage from "./pages/BookingPage";
import CheckoutPage from "./pages/CheckoutPage";
import BookingsPage from "./pages/BookingsPage";

const App = () => (
  <BrowserRouter>
    <Routes>
      {/* Auth — standalone, no sidebar */}
      <Route path="/login" element={<LoginPage />} />

      {/* Main app — sidebar always shown */}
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