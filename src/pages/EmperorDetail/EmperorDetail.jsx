import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import EmpireMap from "./EmpireMap";
import "./EmperorDetail.css";

const EmperorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Redux'tan ilgili lideri bul
  const leader = useSelector((state) =>
    state.empires.emperors.find((emp) => emp.id === parseInt(id))
  );

  if (!leader) return <div className="not-found">Lider bulunamadı.</div>;

  return (
    <motion.div
      className="detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ "--accent": leader.color }}
    >
      <div className="detail-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Geri Dön
        </button>

        <header className="detail-header">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="detail-subtitle"
          >
            {leader.title}
          </motion.span>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {leader.name}
          </motion.h1>
        </header>

        <div className="detail-content">
          <div className="bio-section">
            <h3>Tarihsel Miras</h3>
            <p>{leader.bio}</p>
            {/* Burada daha uzun metinler için Redux verini genişletebilirsin */}
            <p>
              {leader.name},{leader.bio}
            </p>
          </div>

          <div className="stats-box">
            <div className="stat-item">
              <span>Sembol</span>
              <strong>{leader.symbol}</strong>
            </div>
            <div className="stat-item">
              <span>Etki Alanı</span>
              <strong>Siyaset, Askeri, Kültür</strong>
            </div>
          </div>
          <div className="map-section">
            <h3>Etki Alanı</h3>
            <EmpireMap
              coordinates={leader.coordinates}
              color={leader.color}
              name={leader.name}
            />
          </div>
        </div>
      </div>

      {/* Arka plan süslemesi */}
      <div className="bg-glow"></div>
    </motion.div>
  );
};

export default EmperorDetail;
