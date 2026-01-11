import React from "react";
import { useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Emperors.css";

const Emperors = () => {
  const navigate = useNavigate();
  const emperors = useSelector((state) => state.empires.emperors);

  return (
    <div className="emperors-page">
      <header className="page-header">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Yüce Liderler
        </motion.h1>
        <p>Dünya tarihine yön veren, imparatorlukların mimarı olan isimler.</p>
      </header>

      <div className="emperors-grid">
        {emperors.map((leader, index) => (
          <motion.div
            key={leader.id}
            className="leader-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{ "--accent": leader.color }}
          >
            {/* Arka plandaki devasa sembol */}
            <div className="bg-symbol">{leader.symbol}</div>

            <div className="card-inner">
              <span className="leader-title">{leader.title}</span>
              <h2>{leader.name}</h2>
              <p>{leader.bio}</p>
              <button
                className="biography-btn"
                onClick={() => navigate(`/emperors/${leader.id}`)}
              >
                Biyografiyi Oku
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Emperors;
