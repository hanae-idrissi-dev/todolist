
import './MenuDrawer.css';

function MenuDrawer({ isOpen, onClose, theme, onThemeChange }) {

  return (
    <>
      {isOpen && (
        <div className="drawer-overlay" onClick={onClose}></div>
      )}

      <div className={`menu-drawer ${isOpen ? 'open' : ''}`}>

        <div className="drawer-header">
          <h3>Themes</h3>
          <button onClick={onClose}>×</button>
        </div>

        <div className="theme-options">

          <button
            className={theme === 'light' ? 'active' : ''}
            onClick={() => onThemeChange('light')}
          >
            ☀️ Light
          </button>

          <button
            className={theme === 'dark' ? 'active' : ''}
            onClick={() => onThemeChange('dark')}
          >
            🌙 Dark
          </button>

          <button
            className={theme === 'purple' ? 'active' : ''}
            onClick={() => onThemeChange('purple')}
          >
            🎨 Purple
          </button>

        </div>

      </div>
    </>
  );
}

export default MenuDrawer;
