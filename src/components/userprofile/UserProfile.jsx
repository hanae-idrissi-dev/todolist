import './UserProfile.css';

function UserProfile({ utilisateur, isOpen, onClose, onLogout }) {

  if (!isOpen) {
    return null;
  }

  return (
    <div className="profile-overlay" onClick={onClose}>

      <div
        className="profile-card"
        onClick={(e) => e.stopPropagation()}
      >

        <button className="profile-close" onClick={onClose}>
          ×
        </button>

       <div className="profile-avatar">
  {utilisateur.photo ? (
    <img src={utilisateur.photo} alt="Photo de profil" />
  ) : (
    '👤'
  )}
</div>

        <h2>Mon Profil</h2>

        <div className="profile-info">

          <p>
            <strong>Prénom :</strong> {utilisateur.prenom}
          </p>

          <p>
            <strong>Nom :</strong> {utilisateur.nom}
          </p>

          <p>
            <strong>Email :</strong> {utilisateur.email}
          </p>

        </div>

        <button className="logout-btn" onClick={onLogout}>
          Se déconnecter
        </button>

      </div>

    </div>
  );
}

export default UserProfile;