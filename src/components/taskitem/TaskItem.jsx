
import './TaskItem.css';

function TaskItem({ task, onDelete, onToggle }) {

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>

      <label className="task-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span>{task.text}</span>
      </label>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Supprimer
      </button>

    </div>
  );
}

export default TaskItem;
