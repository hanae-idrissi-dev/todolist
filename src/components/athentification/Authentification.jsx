import { useState } from 'react';
import './Authentification.css';

function Authentification({ onLogin }) {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [photo, setPhoto] = useState('');

  const handlePhotoChange = (e) => {
    const fichier = e.target.files[0];

    if (fichier) {
      if (!fichier.type.startsWith('image/')) {
        alert('Veuillez choisir une image');
        return;
      }

      if (fichier.size > 1024 * 1024) {
        alert('La taille de l’image ne doit pas dépasser 1 Mo');
        return;
      }

      const reader = new FileReader();

      reader.onloadend = () => {
        setPhoto(reader.result);
      };

      reader.readAsDataURL(fichier);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prenom.trim() || !nom.trim() || !email.trim() || !password) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    const utilisateur = {
      prenom,
      nom,
      email,
      photo
    };

    onLogin(utilisateur);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Bienvenue !</h1>
        <p>Connectez-vous pour gérer vos tâches.</p>

        <div className="photo-upload">
          <label htmlFor="photo">Photo de profil (facultatif)</label>

          {photo && (
            <img src={photo} alt="Aperçu du profil" />
          )}

          <input
            type="file"
            id="photo"
            accept="image/*"
            onChange={handlePhotoChange}
          />
        </div>

        <input
          type="text"
          placeholder="Prénom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Se connecter
        </button>
      </form>
    </div>
  );
}

export default Authentification;