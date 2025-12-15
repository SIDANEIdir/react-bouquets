import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  // 🔸 Tableau des liens du menu
  const menuItems = [
    { url: "/home", label: "Home" },
    { url: "/bouquets", label: "Bouquets" },
    { url: "/fleurs", label: "Fleurs" },
    { url: "/moncompte", label: "Mon Compte" }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container-fluid">
        {/* Logo avec spinner */}
        <Link className="navbar-brand d-flex align-items-center" to="/home">
          <div className="spinner-border text-warning me-2" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          FleurisMoi
        </Link>

        {/* Bouton pour le menu sur mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Liens du menu */}
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav ms-auto">
            {menuItems.map((item, index) => (
              <li className="nav-item" key={index}>
                <Link className="nav-link" to={item.url}>{item.label}</Link>
              </li>
            ))}

            {/* Exemple de sous-menu (dropdown) */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdownMenuLink"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Nos Services
              </a>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                <li><a className="dropdown-item" href="#">Livraison</a></li>
                <li><a className="dropdown-item" href="#">Abonnement</a></li>
                <li><a className="dropdown-item" href="#">Événements</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
