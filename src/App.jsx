import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './Components/CustomerComponents/NavbarCustomer';
import Footer from './Components/CustomerComponents/FooterCustomer';
import Home from './pages/customerpages/HomeCustomer';
import './App.css';

// --- 1. LAYOUT CHO KHÁCH ) ---
const CustomerLayout = () => (
  <div id="customer-wrapper">
    <Navbar /> 
    <main id="center">
      <Outlet /> {/* Code của Home, Product... sẽ nhảy vào đây */}
    </main>
    <Footer />
  </div>
);


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* NHÓM KHÁCH: URL bắt đầu từ / */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Home />} />
          {/* Thêm trang khách ở đây: <Route path="/cart" element={<Cart />} /> */}
        </Route>

        {/* NHÓM ADMIN: URL bắt đầu bằng /admin */}
        {/* <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<div>Trang thống kê Admin</div>} />
          <Route path="products" element={<div>Quản lý sản phẩm</div>} />
        </Route> */}

        {/* NHÓM CHỦ: URL bắt đầu bằng /owner */}
        {/* <Route path="/owner" element={<OwnerLayout />}>
          <Route path="revenue" element={<div>Báo cáo doanh thu</div>} />
        </Route> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;