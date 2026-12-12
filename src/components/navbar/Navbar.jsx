
import './Navbar.css';

function Navbar({ utilisateur, onProfileClick, onMenuClick }) {

  return (
    <nav className="navbar">

      <button className="menu-btn" onClick={onMenuClick}>
        ☰
      </button>

      <h2>Todo App</h2>

      <button
        className="profile-btn"
        onClick={onProfileClick}
      >
        <span>👤</span>
      </button>

    </nav>
  );
}

export default Navbar;
