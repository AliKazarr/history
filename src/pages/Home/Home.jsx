// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <motion.section
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="hero-content">
          <h1>Tarihin İzinde</h1>
          <p>
            Geçmişin en büyük güçlerini, dünyayı yöneten liderleri ve yüzyıllar
            süren destanları modern bir bakış açısıyla keşfedin.
          </p>
          <button onClick={() => navigate("/empires")} className="cta-button">
            Yolculuğa Başla
          </button>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
