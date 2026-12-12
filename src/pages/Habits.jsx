
import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";

function Habits({ habits, onAddHabit, onToggleHabit, onDeleteHabit }) {
     return(
    <div className="habits-page">
      <h1>My Daily Habits 📋</h1>
      <p>Build good habits, one day at a time.</p>

      <HabitForm onAddHabit={onAddHabit} />

      <HabitList
        habits={habits}
        onToggleHabit={onToggleHabit}
        onDeleteHabit={onDeleteHabit}
      />
    </div>
  );
}

export default Habits;
