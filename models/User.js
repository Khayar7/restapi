// Importation de mongoose
const mongoose = require('mongoose');

// Définition du Schema — structure d'un utilisateur
const UserSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  }
});

// Exportation du modèle
module.exports = mongoose.model('User', UserSchema);
