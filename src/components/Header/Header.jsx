import React from 'react';
import './Header.css';
import image from './images.png';

const Header = () => {
  return (
    <header className="header">
      <div className="header-main">
        <div className="brand-logo"><img
                  src={image}
        
                  alt="Logo"
                  className="brand-logo-image"
                /></div>
        
        <button className="btn-catalog">Katalog</button>
        
        <div className="search-box">
          <input type="text" placeholder="Mahsulotlar va turkumlar izlash" />
        </div>
        
        <div className="nav-icons">
          <span>Kirish</span>
          <span>Saralanganlar</span>
          <span>Savat</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
