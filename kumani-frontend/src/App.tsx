import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './components/layout/Layout';
import Page404 from './pages/public/Page404';
import './styles/globals.css';

// Lazy load page components for better performance
const Home = lazy(() => import('./pages/public/Home'));
const About = lazy(() => import('./pages/public/About'));
const Services = lazy(() => import('./pages/public/Services'));
const Pricing = lazy(() => import('./pages/public/Pricing'));
const Booking = lazy(() => import('./pages/public/Booking'));
const BookingStatus = lazy(() => import('./pages/public/BookingStatus'));
const PaymentProcess = lazy(() => import('./pages/public/PaymentProcess'));
const Enquiry = lazy(() => import('./pages/public/Enquiry'));
const Gallery = lazy(() => import('./pages/public/Gallery'));
const Contact = lazy(() => import('./pages/public/Contact'));
const Privacy = lazy(() => import('./pages/public/Privacy'));
const Terms = lazy(() => import('./pages/public/Terms'));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes with shared layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="booking" element={<Booking />} />
          <Route path="booking-status" element={<BookingStatus />} />
          <Route path="payment-process" element={<PaymentProcess />} />
          <Route path="enquiry" element={<Enquiry />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<Page404 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;