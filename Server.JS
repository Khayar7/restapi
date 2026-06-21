// Importation des modules
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config/.env' });

// Initialisation de l'application Express
const app = express();

// Middleware pour lire le JSON
app.use(express.json());

// Importation du modèle User
const User = require('./models/User');

// ===========================
// GET — Récupérer tous les utilisateurs
// ===========================
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ===========================
// POST — Ajouter un utilisateur
// ===========================
app.post('/users', async (req, res) => {
  try {
    const newUser = new User({
      nom: req.body.nom,
      email: req.body.email,
      age: req.body.age
    });
    const savedUser = await newUser.save();
    res.json(savedUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ===========================
// PUT — Modifier un utilisateur par ID
// ===========================
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ===========================
// DELETE — Supprimer un utilisateur par ID
// ===========================
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: '✅ Utilisateur supprimé !' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
console.log("URI =", process.env.MONGO_URI);


// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connecté à MongoDB !'))
  .catch((err) => console.log('❌ Erreur de connexion :', err));

// Lancement du serveur
app.listen(process.env.PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${process.env.PORT}`);
}); 