
import { useState } from 'react';
import './Authentification.css';

function Authentification({ onLogin }) {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prenom.trim() || !nom.trim() || !email.trim() || !password) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    const utilisateur = {
      prenom,
      nom,
      email
    };

    onLogin(utilisateur);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Bienvenue !</h1>
        <p>Connectez-vous pour gérer vos tâches.</p>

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
