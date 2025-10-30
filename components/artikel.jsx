import React from 'react';

// 1. Impor CSS Anda
import './artikel.css'; 

// 2. Impor Link untuk navigasi
import { Link } from 'react-router-dom';

// 3. Impor semua gambar Anda dari folder assets
// (Pastikan nama file ini sesuai dengan yang ada di folder 'src/assets' Anda)
import logoFlasa from '../assets/logo flasa.png'; 


// 4. Buat fungsi komponen (Nama diawali huruf besar)
function Artikel() {
  return (
    // 5. Gunakan Fragment (<>) sebagai pembungkus utama
    <> 
      <header className="navbar-container"> {/* 'class' menjadi 'className' */}
        <nav className="navbar-menu">
            <div className="navbar-logo">
                {/* 6. Gunakan variabel gambar di 'src' dan tutup tag 'img' */}
                <img src={logoFlasa} alt="Logo Kuliner Palembang" /> 
            </div>
            
            <ul className="nav-links">
                {/* 7. 'a href' menjadi 'Link to' untuk pindah halaman */}
                <li className="nav-item"><Link to="/">Beranda</Link></li> 
                <li className="nav-item"><Link to="/galeri">Galeri</Link></li>
                <li className="nav-item"><a href="#peta">Peta</a></li> {/* link internal (#) tetap pakai 'a' */}
                <li className="nav-item"><Link to="/resep">Resep</Link></li>
                <li className="nav-item active"><Link to="/artikel">Artikel</Link></li> 
                <li className="nav-item"><Link to="/tentangkami">Tentang Kami</Link></li>
            </ul>
        </nav>
      </header>

      <section className="artikel-section">
        <div className="artikel-card">
            <div className="artikel-image">
                <img src={imgArtikel1} alt="Makanan Palembang Selain Pempek" />
            </div>
            <div className="artikel-content">
                <h3>10 Makanan Palembang Selain Pempek yang Wajib Kamu Coba</h3>
                <p>Kalau mendengar nama Palembang, hal pertama yang kamu pikirkan? Kemungkinan terbesar di benak pasti pempek, bukan?</p>
            </div>
        </div>

        <div className="artikel-card">
            <div className="artikel-image">
                <img src={imgArtikel2} alt="Pusaka Kuliner Palembang" />
            </div>
            <div className="artikel-content">
                <h3>Pusaka Kuliner Palembang yang Mulai Langka: Dari Laksan hingga Celimpungan</h3>
                <p>Penasaran dengan pusaka kuliner khas Palembang yang sudah jarang terlihat?</p>
            </div>
        </div>

        <div className="artikel-card">
            <div className="artikel-image">
                <img src={imgArtikel3} alt="7 Kuliner Palembang Lezat" />
            </div>
            <div className="artikel-content">
                <h3>Bukan Pempek! 7 Kuliner Palembang Ini Lezat Dinikmati</h3>
                <p>Bukan pempek? 7 kuliner Palembang ini lezat dinikmati. Ya, kamu tidak salah baca. Kita biasanya pempek dikenal sebagai kuliner Palembang terkenal.</p>
            </div>
        </div>

        <div className="artikel-card">
            <div className="artikel-image">
                <img src={imgArtikel4} alt="Palembang Surga Kuliner" />
            </div>
            <div className="artikel-content">
                <h3>Palembang, Surga Kuliner dan Jejak Sejarah yang Mengagumkan</h3>
                <p>Palembang, ibu kota Sumatera Selatan, adalah kota yang tidak hanya dikenal akan sejarahnya dengan kekayaan surga kuliner yang dimilikinya.</p>
            </div>
        </div>

        <div className="artikel-card">
            <div className="artikel-image">
                <img src={imgArtikel5} alt="Fakta Sejarah Kuliner Palembang" />
            </div>
            <div className="artikel-content">
                <h3>Fakta Sejarah Kuliner Khas Palembang dari Kerajaan Sriwijaya Sampai Saat Ini</h3>
                <p>Palembang dikenal sebagai kota dengan sejuta sejarah, mulai dari kuliner, adat istiadat, sejarah yang dijadikan destinasi wisata unggulan.</p>
            </div>
        </div>
      </section>
    </> // 5. Penutup Fragment
  );
}

// 8. Jangan lupa 'export default'
export default Artikel;