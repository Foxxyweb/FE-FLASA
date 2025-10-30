import React, { useState } from 'react'; // 1. Impor 'useState' untuk filter
import { Link } from 'react-router-dom';   // 2. Impor 'Link' untuk navigasi

// 3. Impor CSS Anda
// (HTML Anda menunjuk ke 'resep.css', jadi saya menggunakan itu)
import './resep.css'; 

// 4. Impor semua gambar Anda
import logoFlasa from '../assets/logo flasa.png';
import pindangIkan from '../assets/pindang ikan.png';
import pindangTulang from '../assets/pindang tulang.png';
import burgo from '../assets/burgoresep.png';
import mieCelor from '../assets/mie celorr.png';
import model from '../assets/model.png';
import martabakHar from '../assets/martabakhar.png';
import kue8Jam from '../assets/kue 8 jamm.png';
import kueMaksuba from '../assets/burgo.png'; // (Pastikan nama file ini benar)
import esKacang from '../assets/eskacangsejarah.png';

// 5. Buat data untuk galeri dalam bentuk array
//    (Kali ini, kita tambahkan 'link' untuk setiap resep)
const kulinerData = [
  { id: 1, title: 'Pindang Ikan', img: pindangIkan, category: 'utama', link: '/resep/pindang-ikan' },
  { id: 2, title: 'Pindang Tulang', img: pindangTulang, category: 'utama', link: '/resep/pindang-tulang' },
  { id: 3, title: 'Burgo', img: burgo, category: 'sarapan', link: '/resep/burgo' },
  { id: 4, title: 'Mie Celor', img: mieCelor, category: 'sarapan', link: '/resep/mie-celor' },
  { id: 5, title: 'Model', img: model, category: 'sarapan', link: '/resep/model' },
  { id: 6, title: 'Martabak Har', img: martabakHar, category: 'sarapan', link: '/resep/martabak-har' },
  { id: 7, title: 'Kue 8 Jam', img: kue8Jam, category: 'penutup', link: '/resep/kue-8-jam' },
  { id: 8, title: 'Kue Maksuba', img: kueMaksuba, category: 'penutup', link: '/resep/kue-maksuba' },
  { id: 9, title: 'Es Kacang', img: esKacang, category: 'penutup', link: '/resep/es-kacang' },
];

function Galeri() {
  // 6. Buat 'state' untuk melacak filter yang sedang aktif
  const [filter, setFilter] = useState('all'); // 'all' adalah nilai default

  // 7. Filter data berdasarkan state yang aktif
  const filteredKuliner = kulinerData.filter(item => 
    filter === 'all' || item.category === filter
  );

  return (
    <>
      <section className="kuliner-galeri">
        <div className="galeri-header-container">
          <div className="galeri-title">
            <h2>Jelajahi Resep Kuliner Palembang</h2>
          </div>
          
          <div className="galeri-description">
            <span className="vertical-line"></span> {/* Tag 'span' ditutup */}
            <p>Sajian khas dengan rasa autentik yang turun-temurun dari generasi ke generasi.</p>
          </div>
        </div>

        {/* 8. Ganti filter 'a href' menjadi 'button' dengan 'onClick' */}
        <div className="kuliner-filter">
          <button 
            className={filter === 'all' ? 'filter-item active' : 'filter-item'}
            onClick={() => setFilter('all')}
          >
            Semua
          </button>
          <button 
            className={filter === 'sarapan' ? 'filter-item active' : 'filter-item'}
            onClick={() => setFilter('sarapan')}
          >
            Sarapan
          </button>
          <button 
            className={filter === 'utama' ? 'filter-item active' : 'filter-item'}
            onClick={() => setFilter('utama')}
          >
            Hidangan Utama
          </button>
          <button 
            className={filter === 'penutup' ? 'filter-item active' : 'filter-item'}
            onClick={() => setFilter('penutup')}
          >
            Hidangan Penutup
          </button>
        </div>

        {/* 9. Tampilkan data yang sudah difilter menggunakan .map() */}
        <div className="kuliner-grid">
          {filteredKuliner.map(item => (
            <div className="kuliner-card" key={item.id}> {/* 'key' wajib ada untuk list */}
              {/* 10. Bungkus card dengan <Link> dinamis */}
              <Link to={item.link}> 
                <img src={item.img} alt={item.title} />
                <h3>{item.title}</h3>
              </Link>
            </div>
          ))}
        </div>
        
        {/* 'script src="resep.js"' tidak diperlukan lagi */}
            
      </section>
    </>
  );
}

export default Galeri;