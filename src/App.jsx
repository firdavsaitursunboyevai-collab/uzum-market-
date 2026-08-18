import React from 'react';
import Header from './components/Header/Header';
import Banner from './components/Banner/Banner'; // Yangi qo'shildi
import ProductList from './components/ProductList/ProductList';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div>
      {/* 1. Yuqori qism */}
      <Header />
      
      {/* 2. Bannerlar va Kategoriyalar qismi */}
      <Banner />
      
      {/* 3. Mahsulotlar ro'yxati */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px' }}>
        <h2 style={{ fontFamily: 'sans-serif', marginBottom: '20px' }}>Tavsiya etamiz</h2>
        <ProductList />
      </div>
      
      {/* 4. Pastki qism */}
      <Footer />
    </div>
  );
}

export default App;
