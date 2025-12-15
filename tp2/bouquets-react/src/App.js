import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Bouquets from "./pages/Bouquets";
import Fleurs from "./pages/Fleurs";
import MonCompte from "./pages/MonCompte";

function App() {
  return (
    <Router>
      {/* La barre de navigation (toujours visible) */}
      <Navbar />

      {/* Contenu principal des pages */}
      <main style={{ paddingTop: "70px" }}>
        <Routes>
          {/* Page par défaut = Bouquets */}
          <Route path="/" element={<Navigate to="/bouquets" replace />} />
          <Route path="/bouquets" element={<Bouquets />} />
          <Route path="/fleurs" element={<Fleurs />} />
          <Route path="/moncompte" element={<MonCompte />} />
          {/* Si l’URL ne correspond à rien */}
          <Route path="*" element={<h2 className="text-center mt-5 text-danger">Page non trouvée ❌</h2>} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
