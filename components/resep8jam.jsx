import React from 'react';
import { Link } from 'react-router-dom'; // 1. Impor 'Link' untuk navigasi

// 2. Impor CSS-nya
import './8jam.css'; // Asumsi file '8jam.css' ada di folder 'components'

// 3. Impor gambar dari folder 'assets'
import logoFlasa from '../assets/logo flasa.png';
import kue8JamImg from '../assets/kue 8 jamm.png';

// 4. Buat fungsi komponen
function ResepKue8Jam() {
  return (
    <> {/* Gunakan fragment sebagai pembungkus */}
      {/* ===== KONTEN UTAMA ===== */}
      <main className="resep-main-container">
        
        <div className="background-wrapper">
          {/* 7. Tombol kembali juga menggunakan 'Link' */}
          <Link to="/resep" className="back-button">&#8249;</Link>

          <div className="resep-content-box">
            <h1 className="resep-title">Resep Kue 8 Jam</h1>
            
            <div className="resep-hero-image">
              <img src={kue8JamImg} alt="Kue 8 Jam" />
            </div>

            <div className="resep-section bahan-section">
              <h2>Bahan</h2>
              <ul>
                <li>10 butir telur ayam</li>
                <li>250 gr gula pasir</li>
                <li>200 gr mentega, cairkan</li>
                <li>150 ml susu kental manis</li>
                <li>1 sdt vanili bubuk</li>
                <li>Daun pisang secukupnya untuk alas</li>
              </ul>
            </div>

            <div className="resep-section langkah-section">
              <h2>Langkah Pembuatan</h2>
              <ol>
                <li>Kocok telur dan gula pasir hingga mengembang dan pucat.</li>
                <li>Masukkan susu kental manis, mentega cair, dan vanili bubuk. Aduk rata.</li>
                <li>Siapkan loyang, lapisi dengan daun pisang yang sudah diolesi sedikit mentega.</li>
                <li>Tuang adonan ke dalam loyang.</li>
                <li>Kukus adonan selama 8 jam penuh dengan api kecil (inilah asal nama Kue 8 Jam).</li>
                <li>Setelah matang, angkat dan dinginkan.</li>
                <li>Potong-potong dan sajikan.</li>
              </ol>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

// 8. Jangan lupa 'export'
export default ResepKue8Jam;