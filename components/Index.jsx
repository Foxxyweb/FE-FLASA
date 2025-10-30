import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './styles.css';

import logoFlasa from '../assets/logo flasa.png';
import pindang from '../assets/pindang.png';
import pempek from '../assets/pempek.png';
import laksan from '../assets/pempek.png';
import tekwan from '../assets/tekwan.png';
import mieCelor from '../assets/mie celor.png';
import jAmpera from '../assets/j ampera.png';
import burgo from '../assets/burgo.png';
import kue8Jam from '../assets/kue 8 jam.png';
import esKacang from '../assets/es kacang 22.png';
import petaPalembang from '../assets/palembang.png'; // <-- GAMBAR SUDAH DI-IMPORT

function Beranda() {
  const [modalOpen, setModalOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const handleOpenModal = (url) => {
    setVideoUrl(url);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setVideoUrl('');
  };

  return (
    <>
      {/* --- HERO SECTION --- */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Jelajah Kuliner Autentik Palembang!</h1>
          <p>Selalu menemukan pengalaman rasa yang kaya akan sejarah dan budaya khas Sumatera Selatan.</p>
          <a href="#" className="btn-primary">Eksplor Sekarang</a>
        </div>
        <div className="hero-image">
          <img src={pindang} alt="Pindang Palembang" />
        </div>
      </section>

      {/* --- MENGAPA KULINER PALEMBANG --- */}
      <section className="section-istimewa">
        <h2>Mengapa Kuliner Palembang Istimewa</h2>
        <div className="cards-container">
          <div className="istimewa-card"><img src={pempek} alt="Pempek" /><p>Cita rasa autentik</p></div>
          <div className="istimewa-card"><img src={laksan} alt="Laksan" /><p>Cerita di balik hidangan</p></div>
          <div className="istimewa-card"><img src={tekwan} alt="Tekwan" /><p>Perpaduan rempah pilihan</p></div>
          <div className="istimewa-card"><img src={mieCelor} alt="Mie Celor" /><p>Bahan lokal berkualitas</p></div>
        </div>
      </section>

      {/* --- 3 VIDEO (KATEGORI) --- */}
      <section className="section-kategori">
        {[
          { title: 'Ragam Santapan', desc: 'Deskripsi singkat tentang ragam kuliner khas Palembang.', video: 'https://www.youtube.com/embed/RAGAM_SANTAPAN' },
          { title: 'Hidangan Utama', desc: 'Nikmati aneka hidangan utama penuh cita rasa.', video: 'https://www.youtube.com/embed/HIDANGAN_UTAMA' },
          { title: 'Kue dan Jajanan', desc: 'Beragam jajanan manis yang melegenda.', video: 'https://www.youtube.com/embed/KUE_JAJANAN' }
        ].map((item, index) => (
          <div className="kategori-card" key={index}>
            <div className="kategori-img-container">
              <img src={jAmpera} alt="Jembatan Ampera" />
              <button className="play-button" onClick={() => handleOpenModal(item.video)}>
                <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <a href="#" className="btn-secondary">Lihat Selengkapnya</a>
          </div>
        ))}
      </section>

      {/* --- RESEP MAKANAN KHAS --- */}
      <section className="section-resep">
        <h2>Resep Makanan Khas Palembang</h2>
        <div className="resep-container">
          <div className="resep-card">
            <h3>BURGO</h3>
            <img src={burgo} alt="Burgo" className="resep-image" />
            <p>Lempengan tepung beras dalam kuah santan gurih.</p>
            <Link to="/resep/burgo" className="btn-resep">Lihat Resep</Link>
          </div>
          <div className="resep-card">
            <h3>KUE 8 JAM</h3>
            <img src={kue8Jam} alt="Kue 8 Jam" className="resep-image" />
            <p>Kue legit Palembang yang dimasak selama delapan jam.</p>
            <Link to="/resep/kue8jam" className="btn-resep">Lihat Resep</Link>
          </div>
          <div className="resep-card">
            <h3>ES KACANG</h3>
            <img src={esKacang} alt="Es Kacang" className="resep-image" />
            <p>Es serut dengan kacang dan sirup khas Palembang.</p>
            <Link to="/resep/eskacang" className="btn-resep">Lihat Resep</Link>
          </div>
        </div>
        <Link to="/resep" className="btn-more-recipes">Lihat Selengkapnya</Link>
      </section>

      {/* --- REKOMENDASI TEMPAT --- */}
      <section className="section-rekomendasi">
        <div className="rekomendasi-map-box">
          {/* KODE LAMA (pake <p>) SUDAH DIGANTI DENGAN KODE DI BAWAH */}
          <img 
            src={petaPalembang} 
            alt="Peta Kuliner Palembang" 
            className="map-image" 
          />
        </div>
        <div className="rekomendasi-content">
          <h2>Rekomendasi Tempat Kuliner Khas Palembang</h2>
          <p>Temukan tempat makan legendaris dan hidden gems khas Palembang yang wajib dikunjungi!</p>
          <Link to="/galeri" className="btn-primary">Jelajahi Di Sini</Link>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer-section">
        © 2025 Flasa | Kuliner Palembang Autentik
      </footer>

      {/* --- MODAL VIDEO --- */}
      {modalOpen && (
        <div className="video-modal active">
          <div className="modal-content">
            <span className="close-button" onClick={handleCloseModal}>&times;</span>
            <iframe
              src={videoUrl}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Video Kuliner"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Beranda;