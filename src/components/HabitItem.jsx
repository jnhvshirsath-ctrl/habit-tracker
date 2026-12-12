
function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <div className="habit-item">
      <div className="habit-info">
        <h3>{habit.name}</h3>

        <p>
          {habit.completed ? "Completed for today ✓" : "Pending"}
        </p>
      </div>

      <div className="habit-actions">
        <button
          className="complete-btn"
          onClick={() => onToggle(habit.id)}
        >
          {habit.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(habit.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
