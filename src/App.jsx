import React from 'react';
import Header from './components/Header/Header';
import Banner from './components/Banner/Banner'; 
import ProductList from './components/ProductList/ProductList';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div>
      <Header />
      
      <Banner />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px' }}>
        <h2 style={{ fontFamily: 'sans-serif', marginBottom: '20px' }}>Tavsiya etamiz</h2>
        <ProductList />
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
