import React from 'react';
import { Link } from 'react-router-dom'; // 1. Impor 'Link'

// 2. Impor CSS-nya
import './tentangkami.css'; // Asumsi file ini ada di folder 'components'

// 3. Impor gambar dari folder 'assets'
import logoFlasa from '../assets/logo flasa.png';

// 4. Buat fungsi komponen
function TentangKami() {
  return (
    <> {/* Gunakan fragment sebagai pembungkus */}
      {/* ===== KONTEN UTAMA ===== */}
      <section className="about-hero-section">
        <div className="about-hero-content">
          <div className="hero-logo-large">
            <img src={logoFlasa} alt="FLASA Flavour Nusantara" />
          </div>
          
          <p className="tagline">Portal kuliner dan gastronomi Palembang. Kami hadir untuk memperkenalkan kekayaan rasa, sejarah, dan budaya kuliner khas Palembang kepada dunia.</p>
          
          <p className="find-us">Di sini, Anda akan menemukan:</p>
          <ul className="info-list">
            <li><span className="yellow-dot">&#9679;</span> Cerita & sejarah kuliner — info di balik setiap hidangan tradisional.</li>
            <li><span className="yellow-dot">&#9679;</span> Panduan wisata kuliner — rekomendasi tempat makan dan festival lokal.</li>
            <li><span className="yellow-dot">&#9679;</span> Resep & inovasi — dari masakan tradisional hingga kreasi modern.</li>
          </ul>
        </div>
      </section>

      <section className="visi-misi-section">
        <h2>Visi dan Misi</h2>
        
        <div className="visi-misi-container">
          <div className="visi-misi-card visi-card">
            <h3 className="card-title">Visi</h3>
            <p>Menjadi platform terpercaya yang menginspirasi, mendukung talenta kreatif, inovatif, dan mendorong pertumbuhan masyarakat luas, serta menjadi solusi bagi pengembangan teknologi informasi, dan layanan digital yang berdaya saing global.</p>
          </div>

          <div className="visi-misi-card misi-card">
            <h3 className="card-title">Misi</h3>
            <ol>
              <li>Mengelola layanan terbuka dengan prinsip tata kelola yang kuat, transparan, akuntabel, dan kepuasan pengguna.</li>
              <li>Menciptakan inovasi berkelanjutan yang kompetitif, unggul, dan responsif untuk memenuhi kebutuhan pasar.</li>
              <li>Menjadi jembatan strategis dan katalisator bagi transformasi teknologi untuk kepentingan dan manfaat.</li>
              <li>Menciptakan ekosistem kerja serta inspirasi untuk mendukung pengoptimalan sumber daya manusia.</li>
              <li>Mengedepankan nilai profesionalisme, integritas, dan keunggulan untuk mencapai tujuan pembangunan.</li>
            </ol>
          </div>
        </div>
      </section>
      
      <section className="kontak-section">
        <div className="kontak-card">
          <h2>Kontak Kami</h2>
          <ul className="kontak-list">
            <li><span className="kontak-label">Email :</span> flasanusantara@gmail.com</li>
            <li><span className="kontak-label">Instagram :</span> @flasanusantara</li>
            <li><span className="kontak-label">Twitter :</span> @flasanusantara</li>
            <li><span className="kontak-label">Nomor Handphone :</span> 081244980923</li>
          </ul>
        </div>
      </section>
    </>
  );
}

// 7. Jangan lupa 'export'
export default TentangKami;