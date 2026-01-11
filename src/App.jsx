import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./app/store";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import Home from "./pages/Home/Home";
import Empires from "./pages/Empires/Empires";
import Emperors from "./pages/Emperors/Emperors";
import Timeline from "./pages/Timeline/Timeline";
import EmperorDetail from "./pages/EmperorDetail/EmperorDetail";
import EmpireDetail from "./pages/EmpireDetail/EmpireDetail";
// Global reset ve fontlar

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/empires" element={<Empires />} />
          <Route path="/emperors" element={<Emperors />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/emperors/:id" element={<EmperorDetail />} />
          <Route path="/empires/:id" element={<EmpireDetail />} />
        </Routes>
        <Footer />
      </Router>
    </Provider>
  );
}

export default App;
