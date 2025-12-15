const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// 🔸 Exemple de données simulées
const bouquets = [
  {
    id: 1,
    nom: "Bouquet de Bejaia",
    descr: "Un dosage parfait de jasmins et de tulipes, des couleurs éclatantes.",
    image: "https://images.unsplash.com/photo-1641792683058-4f7d9340c8a6",
    prix: 1500,
    likes: 0,
  },
  {
    id: 2,
    nom: "Bouquet d’Alger",
    descr: "Un mélange merveilleux de jasmins et de senteurs méditerranéennes.",
    image: "https://plus.unsplash.com/premium_photo-1673427043687-47efe08f42b1",
    prix: 2000,
    likes: 0,
  },
  {
    id: 3,
    nom: "Bouquet d’Oran",
    descr: "Un bouquet de roses et de lys pour des moments inoubliables.",
    image: "https://images.unsplash.com/photo-1591533985237-e813a3f3ebb9",
    prix: 2000,
    likes: 0,
  },
];

// 🔹 Compteur global de requêtes (pour la question 4)
let requestCount = 0;
app.use((req, res, next) => {
  requestCount++;
  next();
});

// 🔹 Route principale : /api/bouquets
app.get("/api/bouquets", (req, res) => {
  res.json(bouquets);
});

// 🔹 Route pour liker un bouquet
app.post("/like", (req, res) => {
  const id = parseInt(req.query.id);
  const bouquet = bouquets.find((b) => b.id === id);

  if (bouquet) {
    bouquet.likes++;
    console.log(`💗 Nouveau like → ${bouquet.nom} (${bouquet.likes} likes)`);
    res.json({ id: bouquet.id, likes: bouquet.likes });
  } else {
    res.status(404).json({ message: "Bouquet non trouvé" });
  }
});

// 🔹 Statistiques sur le nombre de requêtes/minute
app.get("/stats", (req, res) => {
  res.json({ requestsThisMinute: requestCount });
});

// 🔹 Réinitialiser le compteur chaque minute
setInterval(() => {
  console.log("📊 Nombre de requêtes cette minute :", requestCount);
  requestCount = 0;
}, 60000);

// 🔹 Démarrer le serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur http://localhost:${PORT}`);
});
