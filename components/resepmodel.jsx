import React from 'react';
import { Link } from 'react-router-dom';
import './model.css'; 

import logoFlasa from '../assets/logo flasa.png';
import modelImg from '../assets/model.png';

function ResepModel() {
  return (
    <>
      <main className="resep-main-container">
        
        <div className="background-wrapper">
          <Link to="/resep" className="back-button"> &#8249; </Link>

          <div className="resep-content-box">
            <h1 className="resep-title">Resep Model</h1>
            
            <div className="resep-hero-image">
              <img src={modelImg} alt="Model Palembang" /> 
            </div>

            <div className="resep-section bahan-section">
              <h2>Bahan</h2>
              
              <div className="bahan-columns">
                
                <div className="bahan-list">
                  <h3>Bahan Adonan Model:</h3>
                  <ul>
                    <li>200 gr ikan giling (ikan tenggiri lebih enak)</li>
                    <li>100 gr tepung sagu</li>
                    <li>1 butir putih telur</li>
                    <li>½ sdt garam</li>
                    <li>100 ml air es</li>
                  </ul>
                </div>

                <div className="bahan-list">
                  <h3>Bahan Kuah:</h3>
                  <ul>
                    <li>750 ml kaldu udang / ikan</li>
                    <li>5 siung bawang merah, haluskan</li>
                    <li>3 siung bawang putih, haluskan</li>
                    <li>2 buah cabai merah keriting, haluskan</li>
                    <li>1 sdm ebi, rendam lalu haluskan</li>
                    <li>2 batang serai, memarkan</li>
                    <li>2 cm lengkuas, memarkan</li>
                    <li>Garam, gula, merica secukupnya</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="resep-section langkah-section">
              <h2>Langkah Pembuatan</h2>
              <ol>
                <li>Campur ikan giling, putih telur, garam, tepung sagu, dan air es. Aduk hingga kalis.</li>
                <li>Bentuk adonan bulat atau lonjong, rebus dalam air mendidih hingga mengapung, tiriskan.</li>
                <li>Tumis bawang merah, bawang putih, cabai, dan ebi hingga harum. Masukkan serai dan lengkuas.</li>
                <li>Tuang kaldu, bumbui dengan garam, gula, dan merica. Masak hingga kuah mendidih dan harum.</li>
                <li>Masukkan model rebus ke dalam kuah. Biarkan sebentar agar bumbu meresap.</li>
                <li>Sajikan model dengan kuah panas, tambahkan telur rebus, timun serut, sambal, dan taburan bawang goreng.</li>
              </ol>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
export default ResepModel;