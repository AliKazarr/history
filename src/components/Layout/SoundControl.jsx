import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMute } from "../../features/uiSlice";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./SoundControl.css";
const SoundControl = () => {
  const dispatch = useDispatch();
  const isMuted = useSelector((state) => state.ui.isMuted);
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => dispatch(toggleMute())}
    >
      {isMuted ? "🔇" : "🔊"}
      <span className="sound-text">{isMuted ? "Sesi Aç" : "Sessiz "}</span>
    </motion.div>
  );
};

export default SoundControl;
