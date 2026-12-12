
import { useState } from "react";

function HabitForm({ onAddHabit }) {
  const [habitName, setHabitName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!habitName.trim()) {
      return;
    }

    onAddHabit(habitName);
    setHabitName("");
  };

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new habit..."
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
      />

      <button type="submit">+ Add Habit</button>
    </form>
  );
}

export default HabitForm;
