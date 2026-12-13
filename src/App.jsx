
import { useState, useEffect } from 'react';
import Authentification from './components/athentification/Authentification';
import Navbar from './components/navbar/Navbar';
import MenuDrawer from './components/menudrawer/MenuDrawer';
import UserProfile from './components/userprofile/UserProfile';
import TodoList from './components/todolist/TodoListe';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {

  const [utilisateur, setUtilisateur] = useState(() => {
    try {
      const donnees = localStorage.getItem('utilisateur');
      return donnees ? JSON.parse(donnees) : null;
    } catch {
      return null;
    }
  });

  const [menuOuvert, setMenuOuvert] = useState(false);
  const [profilOuvert, setProfilOuvert] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    if (utilisateur) {
      localStorage.setItem(
        'utilisateur',
        JSON.stringify(utilisateur)
      );
    }
  }, [utilisateur]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const connecter = (user) => {
    setUtilisateur(user);
  };

  const deconnecter = () => {
    localStorage.removeItem('utilisateur');
    setUtilisateur(null);
    setProfilOuvert(false);
    setMenuOuvert(false);
  };

  return (
    <div className={`app theme-${theme}`}>

      {!utilisateur ? (

        <Authentification onLogin={connecter} />

      ) : (

        <>
          <Navbar
  utilisateur={utilisateur}
  onMenuClick={() => setMenuOuvert(true)}
  onProfileClick={() => setProfilOuvert(true)}
  darkMode={theme === 'dark'}
  onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
/>

          <MenuDrawer
            isOpen={menuOuvert}
            onClose={() => setMenuOuvert(false)}
            theme={theme}
            onThemeChange={setTheme}
          />

          <UserProfile
            utilisateur={utilisateur}
            isOpen={profilOuvert}
            onClose={() => setProfilOuvert(false)}
            onLogout={deconnecter}
          />

          <main className="main-content">
            <TodoList utilisateur={utilisateur} />
          </main>

          <Footer />
        </>

      )}

    </div>
  );
}

export default App;