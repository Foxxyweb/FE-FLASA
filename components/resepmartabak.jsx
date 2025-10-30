import React from 'react';
import { Link } from 'react-router-dom';

import './martabakharr.css'; 

import logoFlasa from '../assets/logo flasa.png';
import martabakHarImg from '../assets/martabakhar.png';

function ResepMartabakHar() {
  return (
    <>
      <main className="resep-main-container">
        
        <div className="background-wrapper">
          <Link to="/resep" className="back-button">
            &#8249;
          </Link>

          <div className="resep-content-box">
            <h1 className="resep-title">Resep Martabak Har</h1>
            
            <div className="resep-hero-image">
              <img src={martabakHarImg} alt="Martabak Har" />
            </div>

            <div className="resep-section bahan-section">
              <h2>Bahan</h2>
              
              <div className="bahan-columns">
                
                <div className="bahan-list">
                  <h3>Bahan Kulit Martabak</h3>
                  <ul>
                    <li>250 gram tepung terigu protein sedang</li>
                    <li>1 butir telur ayam</li>
                    <li>½ sdt garam</li>
                    <li>2 sdm minyak goreng</li>
                    <li>130 ml air secukupnya, sampai kalis</li>
                    <li>Minyak goreng secukupnya (untuk merendam adonan kulit)</li>
                    <li>1 butir telur ayam</li>
                    <li>2 butir telur bebek (opsional, lebih gurih)</li>
                    <li>1 sdm bawang bombay cincang halus atau daun bawang iris</li>
                    <li>Garam secukupnya</li>
                  </ul>
                </div>

                <div className="bahan-list">
                  <h3>Bahan Kuah Kari</h3>
                  <ul>
                    <li>250 gram daging sapi, rebus lalu potong kecil</li>
                    <li>3 sdm bumbu kari instan (atau buat bumbu sendiri)</li>
                    <li>3 siung bawang putih</li>
                    <li>3 siung bawang merah</li>
                    <li>2 cm jahe</li>
                    <li>2 cm lengkuas</li>
                    <li>2 cm kunyit</li>
                    <li>2 lembar daun salam</li>
                    <li>1 batang serai, memarkan</li>
                    <li>2 sdm santan kental</li>
                    <li>600 ml air</li>
                    <li>Garam, gula, penyedap secukupnya</li>
                    <li>Minyak untuk menumis</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="resep-section langkah-section">
              <h2>Langkah Pembuatan</h2>
              <ol>
                <li>Campur tepung beras, tepung sagu, garam, dan air hingga adonan cair rata.</li>
                <li>Panaskan wajan anti lengket, tuang adonan tipis-tipis lalu buat dadar. Angkat dan gulung panjang kecil-kecil.</li>
                <li>Tumis bawang merah, bawang putih, dan kunyit hingga harum. Tambahkan daun salam dan serai.</li>
                <li>Masukkan santan encer, aduk rata, lalu tambahkan santan kental. Bumbui dengan garam dan gula, masak hingga kuah matang.</li>
                <li>Sajikan potongan kulit burgo dalam mangkuk, siram dengan kuah santan hangat.</li>
                <li>Taburi bawang goreng dan tambahkan sambal sesuai selera.</li>
              </ol>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
export default ResepMartabakHar;