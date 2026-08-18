import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Biz haqimizda</h4>
          <p>Topshirish punktlari</p>
          <p>Vakansiyalar</p>
        </div>
        <div className="footer-section">
          <h4>Foydalanuvchilarga</h4>
          <p>Biz bilan bog'lanish</p>
          <p>Savol-javoblar</p>
        </div>
        <div className="footer-section">
          <h4>Tadbirkorlarga</h4>
          <p>Uzumda soting</p>
          <p>Sotuvchi kabineti</p>
        </div>
      </div>
      <div className="footer-copyright">
        <p>© 2026 Uzum Market. Kloni</p>
      </div>
    </footer>
  );
};

export default Footer;
