import React from 'react';
import { Link } from 'react-router-dom';
import './reseppindangikan.css';

import logoFlasa from '../assets/logo flasa.png';
import pindangIkanImg from '../assets/pindang ikan.png';

function ResepPindangIkan() {
  return (
    <>
      <main className="resep-main-container">
        
        <div className="background-wrapper">
          <Link to="/resep" className="back-button">
            &#8249; 
          </Link>

          <div className="resep-content-box">
            <h1 className="resep-title">Resep Pindang Ikan</h1>
            
            <div className="resep-hero-image">
              <img src={pindangIkanImg} alt="Pindang Ikan" /> 
            </div>

            <div className="resep-section bahan-section">
              <h2>Bahan</h2>
              <ul>
                <li>500 gr ikan patin / ikan gabus (potong sesuai selera)</li>
                <li>1 liter air</li>
                <li>2 batang serai, memarkan</li>
                <li>3 lembar daun salam</li>
                <li>3 lembar daun jeruk</li>
                <li>2 cm lengkuas, memarkan</li>
                <li>2 buah tomat merah, potong-potong</li>
                <li>10 buah cabai rawit utuh (atau sesuai selera pedas)</li>
                <li>5 sdm kecap manis</li>
                <li>2 sdm air asam jawa</li>
                <li>Garam dan gula secukupnya</li>
                <li><strong>Bumbu Halus:</strong></li>
                <ul className="nested-list"> 
                  <li>5 siung bawang merah</li>
                  <li>3 siung bawang putih</li>
                  <li>2 cm kunyit</li>
                  <li>1 cm jahe</li>
                  <li>5 buah cabai merah keriting (sesuai selera)</li>
                </ul>
              </ul>
            </div>

            <div className="resep-section langkah-section">
              <h2>Langkah Pembuatan</h2>
              <ol>
                <li>Haluskan semua bumbu halus, lalu tumis hingga harum.</li>
                <li>Masukkan serai, lengkuas, daun salam, dan daun jeruk. Tumis sebentar.</li>
                <li>Tuangkan air, biarkan mendidih. Tambahkan garam, gula, kecap manis, dan air asam jawa.</li>
                <li>Masukkan ikan, masak hingga matang dan kuah meresap.</li>
                <li>Tambahkan tomat dan cabai rawit, masak sebentar hingga layu.</li>
                <li>Sajikan pindang ikan panas dengan nasi hangat.</li>
              </ol>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
export default ResepPindangIkan;