import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateLikes } from "../store/store";

function Bouquet({ bouquet }) {
  const [liked, setLiked] = useState(false);
  const dispatch = useDispatch();

  const toggleLike = () => {
    // Changer l'état du bouton
    const newLiked = !liked;
    setLiked(newLiked);

    // Envoyer la requête au backend
    fetch(`http://localhost:5000/like?id=${bouquet.id}`, { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        // Met à jour Redux avec le nouveau total
        dispatch(updateLikes({ id: data.id, likes: data.likes }));
      })
      .catch((err) => console.error("Erreur Like :", err));
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={bouquet.image}
          className="card-img-top"
          alt={bouquet.nom}
          style={{ objectFit: "cover", height: "220px" }}
        />
        <div className="card-body">
          <h5 className="card-title">{bouquet.nom}</h5>
          <p className="card-text">{bouquet.descr}</p>
          <p className="fw-bold text-primary">{bouquet.prix} DA</p>

          {/* 💗 Le compteur de likes est affiché ici */}
          <p>❤️ {bouquet.likes ?? 0} J’aime</p>

          {/* Bouton de like */}
          <button
            onClick={toggleLike}
            className={`btn btn-sm ${liked ? "btn-danger" : "btn-outline-danger"}`}
          >
            {liked ? "Je n’aime plus" : "J’aime"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Bouquet;
