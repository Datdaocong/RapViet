import { Navigate, Route, Routes } from 'react-router-dom';
import Banner from './components/Banner';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

// Các trang của các giai đoạn sau.
// import MovieDetail from './pages/MovieDetail';
// import BookingPage from './pages/BookingPage';
// import Login from './pages/Login';
// import MyTickets from './pages/MyTickets';
// import AdminSidebar from './components/AdminSidebar';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Đến nội dung chính</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={
            <>
              <Banner />
              <section className="container page" aria-labelledby="catalog-title">
                <h2 id="catalog-title">Phim tại rạp</h2>
                <p className="muted">Danh sách phim sẽ có trong bản cập nhật tiếp theo.</p>
              </section>
            </>
          } />
          {/*
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/admin" element={<AdminSidebar />} />
          */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
