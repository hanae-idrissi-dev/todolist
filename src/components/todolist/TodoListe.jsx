
import { useState, useEffect } from 'react';
import TaskItem from '../taskitem/TaskItem';
import './TodoList.css';

function TodoList({ utilisateur }) {

  const storageKey = `taches_${utilisateur.email}`;

  const [taches, setTaches] = useState(() => {
    try {
      const donnees = localStorage.getItem(storageKey);
      return donnees ? JSON.parse(donnees) : [];
    } catch {
      return [];
    }
  });

  const [nouvelleTache, setNouvelleTache] = useState('');

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(taches));
  }, [taches, storageKey]);

  const ajouterTache = (e) => {
    e.preventDefault();

    if (nouvelleTache.trim() === '') {
      return;
    }

    const tache = {
      id: Date.now(),
      text: nouvelleTache.trim(),
      completed: false
    };

    setTaches([...taches, tache]);
    setNouvelleTache('');
  };

  const supprimerTache = (id) => {
    setTaches(taches.filter((tache) => tache.id !== id));
  };

  const terminerTache = (id) => {
    setTaches(
      taches.map((tache) =>
        tache.id === id
          ? { ...tache, completed: !tache.completed }
          : tache
      )
    );
  };

  return (
    <div className="todo-container">

      <h1>Ma To-Do List</h1>

      <form className="todo-form" onSubmit={ajouterTache}>

        <input
          type="text"
          placeholder="Nouvelle tâche..."
          value={nouvelleTache}
          onChange={(e) => setNouvelleTache(e.target.value)}
        />

        <button type="submit">
          Ajouter
        </button>

      </form>

      <div className="tasks-list">

        {taches.map((tache) => (
          <TaskItem
            key={tache.id}
            task={tache}
            onDelete={supprimerTache}
            onToggle={terminerTache}
          />
        ))}

      </div>

    </div>
  );
}

export default TodoList;
