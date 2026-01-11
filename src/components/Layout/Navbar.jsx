import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import { useSelector } from "react-redux";
import useSound from "use-sound";
import flipSfx from "../../assets/sounds/page-flip.mp3";
// SoundControl bileşenini içeri aktar
import SoundControl from "./SoundControl";

const Navbar = () => {
  const location = useLocation();
  const isMuted = useSelector((state) => state.ui.isMuted);
  const [playFlip] = useSound(flipSfx, { volume: 0.5 });

  // Navigasyon tıklamalarında ses çalma fonksiyonu
  const handleNavClick = () => {
    if (!isMuted) playFlip();
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-glass">
        <div className="logo">
          <Link to="/" onClick={handleNavClick}>
            <span>▲</span> ATLAS
          </Link>
        </div>

        <div className="nav-links">
          <Link
            to="/"
            onClick={handleNavClick}
            className={location.pathname === "/" ? "active" : ""}
          >
            Ana Sayfa
          </Link>
          <Link
            to="/empires"
            onClick={handleNavClick}
            className={location.pathname === "/empires" ? "active" : ""}
          >
            İmparatorluklar
          </Link>
          <Link
            to="/timeline"
            onClick={handleNavClick}
            className={location.pathname === "/timeline" ? "active" : ""}
          >
            Zaman Tüneli
          </Link>
          <Link
            to="/emperors"
            onClick={handleNavClick}
            className={location.pathname === "/emperors" ? "active" : ""}
          >
            İmparatorlar
          </Link>

          {/* SES KONTROL BUTONU BURAYA EKLENDİ */}
          <SoundControl />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
