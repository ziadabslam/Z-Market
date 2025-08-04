import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Shop from './pages/Shop.jsx';
import Shopcatagory from './pages/Shopcategory.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Loginsignup from './pages/Loginsignup.jsx'
import Footer from './components/Footer/Footer.jsx';
import banner_mens from './components/Assets/banner_mens.png'
import  banner_women from './components/Assets/banner_women.png'
import banner_kids from './components/Assets/banner_kids.png'


function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Shop/>} />
        <Route path="/men" element={<Shopcatagory banner={banner_mens} category="men"/>} />
        <Route path="/women" element={<Shopcatagory banner={banner_women} category="women"/>} />
        <Route path="/kids" element={<Shopcatagory banner={banner_kids} category="kid" />} />
         <Route path="/Product" element={<Product/>} />
          <Route path="/product/:productId" element={<Product/>} />
           <Route path="/Cart" element={<Cart/>} />
            <Route path="/Login" element={<Loginsignup/>} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
