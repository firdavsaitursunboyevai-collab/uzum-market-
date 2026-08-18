import React from 'react';
import './Banner.css';
import Image from './photo_2026-08-18_10-43-14.jpg';

const Banner = () => {
  return (
    <div className="banner-section">
    
      <div className="categories-menu">
        <span className="bold-cat"> Arzon narxlar kafolati</span>
        <span> Onalar va bolalar uchun</span>
        <span> Maktab bozori</span>
        <span> Yozgi kolleksiya</span>
        <span> Mebel</span>
        <span> Turizm va baliq ovi</span>
        <span> Elektronika</span>
        <span>Kiyim</span>
        <span>Yana </span>
      </div>

      <div className="main-banner">
        <img
          src={Image}

          alt="Banner"
          className="banner-image"
        />
      </div>

      <div className="mini-categories">
        <div className="mini-card"> Maishiy texnika</div>
        <div className="mini-card"> Kundalik ishlatishga</div>
        <div className="mini-card"> Zamonaviy bozor</div>
        <div className="mini-card"> Maktab bozori</div>
      </div>
    </div>
  );
};

export default Banner;
