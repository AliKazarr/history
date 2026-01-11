import React from "react";
import "./Empires.css";
import { useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import EmpireCard from "../../components/UI/EmpireCard";

const Empires = () => {
  const empires = useSelector((state) => state.empires.list);
  return (
    <div className="empires-page">
      <div className="page-header">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Büyük Medeniyetler
        </motion.h2>
        <div className="divider"></div>
      </div>
      <div className="empires-grid">
        {empires.map((empire, index) => (
          <EmpireCard key={index} empire={empire} />
        ))}
      </div>
    </div>
  );
};

export default Empires;
