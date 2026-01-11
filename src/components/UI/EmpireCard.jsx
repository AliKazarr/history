import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./EmpireCard.css";
import { useNavigate } from "react-router-dom";
const EmpireCard = ({ empire, index }) => {
  // Renk efektleri için HEX'i RGB'ye çevirip CSS variable olarak geçebiliriz
  // Şimdilik doğrudan rengi kullanıyoruz.
  const navigate = useNavigate();
  return (
    <motion.div
      className="empire-card"
      style={{ "--empire-color": empire.color }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <span className="era-tag">{empire.era}</span>
      <h3>{empire.name}</h3>
      <p style={{ color: "#888", fontSize: "0.9rem" }}>{empire.description}</p>

      <div
        className="card-footer"
        onClick={() => navigate(`/empires/${empire.id}`)}
      >
        DETAYLARI İNCELE <span>→</span>
      </div>
    </motion.div>
  );
};

export default EmpireCard;
