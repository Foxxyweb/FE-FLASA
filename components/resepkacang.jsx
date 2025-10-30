import React from 'react';
import { Link } from 'react-router-dom'; 
import './resepkacang.css';

import logoFlasa from '../assets/logo flasa.png';
import esKacangImg from '../assets/eskacangsejarah.png';

function ResepEsKacang() {
  return (
    <> 
      <main className="resep-main-container">
        
        <div className="background-wrapper">
          <Link to="/resep" className="back-button">
            &#8249;
          </Link>

          <div className="resep-content-box">
            <h1 className="resep-title">Resep Es Kacang</h1>
            
            <div className="resep-hero-image">
              <img src={esKacangImg} alt="Es Kacang" />
            </div>

            <div className="resep-section bahan-section">
              <h2>Bahan</h2>
              <ul>
                <li>150 gr kacang merah, rebus hingga empuk</li>
                <li>200 gr es serut</li>
                <li>3 sdm sirup merah manis (cocopandan / sesuai selera)</li>
                <li>3 sdm susu kental manis</li>
                <li>2 sdm tape singkong (opsional)</li>
                <li>Potongan buah segar (nangka/kelapa muda/alpukat, opsional)</li>
                <li>1 sdm kacang tanah sangrai (untuk taburan)</li>
              </ul>
            </div>

            <div className="resep-section langkah-section">
              <h2>Langkah Pembuatan</h2>
              <ol>
                <li>Siapkan mangkuk saji, masukkan kacang merah rebus sebagai dasar.</li>
                <li>Tambahkan tape singkong atau buah segar jika menggunakan.</li>
                <li>Tuangkan es serut hingga menutupi kacang merah.</li>
                <li>Siram dengan sirup merah dan susu kental manis di atas es serut.</li>
                <li>Taburi dengan kacang tanah sangrai.</li>
                <li>Sajikan segera dalam keadaan dingin untuk kesegaran maksimal.</li>
              </ol>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
export default ResepEsKacang;