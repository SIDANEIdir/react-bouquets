import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setBouquets } from "../store/store";
import Bouquet from "../components/Bouquet";
import { myFetch } from "../comm/myfetch";

function Bouquets() {
  const dispatch = useDispatch();
  const bouquets = useSelector((state) => state.bouquets.list);

  // 🔹 Chargement initial des bouquets
  useEffect(() => {
    const loadBouquets = () => {
      myFetch("/bouquets")
        .then((data) => dispatch(setBouquets(data)))
        .catch((err) => console.error("Erreur:", err));
    };

    loadBouquets(); // première récupération

    // 🔁 Polling toutes les 60 secondes
    const interval = setInterval(loadBouquets, 60000);

    // 🔹 Nettoyage si on quitte la page
    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center text-primary">🌸 Nos Bouquets 🌸</h1>
      <div className="row">
        {bouquets.map((bq) => (
          <Bouquet key={bq.id} bouquet={bq} />
        ))}
      </div>
    </div>
  );
}

export default Bouquets;
