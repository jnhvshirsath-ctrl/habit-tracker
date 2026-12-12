
import HabitItem from "./HabitItem";

function HabitList({ habits, onToggleHabit, onDeleteHabit }) {
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <h3>No habits yet! 🌱</h3>
        <p>Add your first habit to get started.</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={onToggleHabit}
          onDelete={onDeleteHabit}
        />
      ))}
    </div>
  );
}

export default HabitList;
