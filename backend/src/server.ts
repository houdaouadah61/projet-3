import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import movieRoutes from "./routes/movie.routes";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/movies", movieRoutes);

// (Optionnel) route test
app.get("/", (_req, res) => {
  res.send("API Movies OK");
});

// Mongo + start server
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI manquant dans .env");
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB Atlas connecté");
    app.listen(PORT, () => {
      console.log(` Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erreur connexion MongoDB:", err);
  });
