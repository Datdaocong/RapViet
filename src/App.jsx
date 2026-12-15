import { Route, Routes } from 'react-router-dom';
import Banner from './components/Banner';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import NotFound from './pages/NotFound';

// Các trang của các giai đoạn sau.
// import MovieDetail from './pages/MovieDetail';
// import BookingPage from './pages/BookingPage';
// import Login from './pages/Login';
// import MyTickets from './pages/MyTickets';
// import AdminSidebar from './components/AdminSidebar';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Đến nội dung chính</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={
            <>
              <Banner />
              <HomePage />
            </>
          } />
          {/*
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/admin" element={<AdminSidebar />} />
          */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
