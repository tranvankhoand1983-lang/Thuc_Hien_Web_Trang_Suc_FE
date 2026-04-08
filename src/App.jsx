import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/CustomerComponents/NavbarCustomer';
import Footer from './Components/CustomerComponents/FooterCustomer';
import Home from './pages/customerpages/HomeCustomer';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div id="app-wrapper">
        <Navbar /> 
        <main id="center">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Sau này thêm trang khác thì viết Route vào đây */}
          </Routes>
        </main>

        {/* Luôn hiện ở dưới */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;