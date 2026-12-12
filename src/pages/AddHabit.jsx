
import { useState } from "react";

function AddHabit({ onAddHabit, onNavigate }) {
  const [habitName, setHabitName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!habitName.trim()) {
      setError("Please enter a habit name.");
      return;
    }

    onAddHabit(habitName, description);
    setHabitName("");
    setDescription("");
    setError("");
    onNavigate("habits");
  };

  return (
    <div className="habits-page">
      <h1>Add New Habit 🌱</h1>
      <p>Create a new habit to track your daily progress.</p>

      <form className="habit-form" onSubmit={handleSubmit}>
        <div>
          <label>Habit Title</label>
          <input
            type="text"
            placeholder="e.g. Read a book"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
          />
        </div>

        <div>
          <label>Description (Optional)</label>
          <input
            type="text"
            placeholder="e.g. Read at least 10 pages daily"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="button" onClick={() => onNavigate("habits")}>
          Cancel
        </button>

        <button type="submit">Add Habit</button>
      </form>
    </div>
  );
}

export default AddHabit;
