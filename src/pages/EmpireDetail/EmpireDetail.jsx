import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import EmpireMap from "../EmperorDetail/EmpireMap"; // Önceki harita bileşenini kullanıyoruz
import "./EmpireDetail.css";
import useSound from "use-sound";
import { useEffect } from "react";
import backgroundMusic from "../../assets/sounds/ancient-atmosphere.mp3";
const EmpireDetail = () => {
  const isMuted = useSelector((state) => state.ui.isMuted);
  const [play, { stop, sound }] = useSound(backgroundMusic, {
    volume: 0.3,
    loop: true,
    interrupt: true,
  });
  useEffect(() => {
    if (isMuted) {
      stop();
      if (sound) sound.pause(); // Kütüphane bazen stop'u kaçırır, doğrudan pause çakıyoruz
    } else {
      play();
    }
    return () => stop();
  }, [isMuted, play, stop, sound]);
  const { id } = useParams();
  const navigate = useNavigate();
  const empire = useSelector((state) =>
    state.empires.list.find((e) => e.id === parseInt(id))
  );

  if (!empire) return <div className="loading">Yükleniyor...</div>;

  return (
    <motion.div
      className="empire-mega-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ "--accent": empire.color }}
    >
      {/* Hero Section */}
      <section
        className="empire-hero"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent, #0a0a0c), url(${empire.heroImage})`,
        }}
      >
        <div className="hero-overlay"></div>
        <button onClick={() => navigate(-1)} className="back-link">
          ← Galeriye Dön
        </button>
        <motion.div
          className="hero-text"
          initial={{ y: 50 }}
          animate={{ y: 0 }}
        >
          <span>{empire.era}</span>
          <h1>{empire.name}</h1>
        </motion.div>
      </section>

      <div className="content-wrapper">
        {/* İstatistik Kartları */}
        <section className="stats-grid">
          <div className="stat-card">
            <h4>Yüzölçümü</h4>
            <p>5.0 Milyon km²</p>
          </div>
          <div className="stat-card">
            <h4>Başkent</h4>
            <p>Roma / İstanbul</p>
          </div>
          <div className="stat-card">
            <h4>Dil</h4>
            <p>Latince / Osmanlı Türkçesi</p>
          </div>
        </section>

        {/* Ana İçerik */}
        <div className="main-grid">
          <aside className="description-text">
            <h2>Tarihsel Genel Bakış</h2>
            <p>
              Bu imparatorluk, tarihin gördüğü en geniş sınırlara ulaşmış,
              hukuktan mimariye, savaş sanatından devlet yönetimine kadar modern
              medeniyetin temellerini atmıştır. Yüzyıllar boyunca süren
              hakimiyeti, sadece askeri güçle değil, kültürel bir asimilasyon ve
              entegrasyon başarısıyla sağlanmıştır.
            </p>
            <h3>Önemli Miraslar</h3>
            <ul>
              <li>Merkezi Yönetim Sistemi</li>
              <li>Mimari Şaheserler ve Altyapı</li>
              <li>Evrensel Hukuk Kuralları</li>
            </ul>
          </aside>

          <aside className="interactive-sidebar">
            <h3>Coğrafi Hakimiyet</h3>
            <div className="mini-map">
              <EmpireMap
                coordinates={
                  empire.id === 1 ? [41.8902, 12.4922] : [41.0082, 28.9784]
                }
                color={empire.color}
                name={empire.name}
              />
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
};

export default EmpireDetail;
