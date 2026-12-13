import './Navbar.css';

function Navbar({ utilisateur, onProfileClick, onMenuClick, darkMode, onToggleTheme }) {

  return (
    <nav className="navbar">

      <button className="menu-btn" onClick={onMenuClick}>
        ☰
      </button>

      <h2>Todo App</h2>

      <button className="theme-btn" onClick={onToggleTheme}>
        {darkMode ? '☀️' : '🌙'}
      </button>

      <button
  className="profile-btn"
  onClick={onProfileClick}
>
  {utilisateur.photo ? (
    <img src={utilisateur.photo} alt="Profil" />
  ) : (
    <span>👤</span>
  )}
</button>

    </nav>
  );
}

export default Navbar;