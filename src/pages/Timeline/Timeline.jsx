import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./Timeline.css";
import timelineData from "./timeline";

const Timeline = () => {
  return (
    <div className="timeline-page">
      <div className="timeline-header">
        <h1>Zamanın Akışı</h1>
        <p>Yüzyılları birbirine bağlayan kritik dönüm noktaları.</p>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>

        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="timeline-content">
              <span className="year-label">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="timeline-dot"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
