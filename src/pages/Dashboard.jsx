
function Dashboard({ userName, habits, onNavigate }) {
  const totalHabits = habits.length;

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length;

  const remainingHabits = totalHabits - completedHabits;

  const progress =
    totalHabits === 0
      ? 0
      : Math.round((completedHabits / totalHabits) * 100);

  return (
    <div className="dashboard">
      <h1>Welcome back, {userName}! 👋</h1>
      <p>Stay consistent with your daily habits.</p>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{totalHabits}</h2>
          <p>Total Habits</p>
        </div>

        <div className="stat-card completed-card">
          <h2>{completedHabits}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card remaining-card">
          <h2>{remainingHabits}</h2>
          <p>Remaining</p>
        </div>
      </div>

      <div className="progress-card">
        <h3>Today's Progress</h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p>
          {completedHabits} of {totalHabits} completed ({progress}%)
        </p>
      </div>

      <button onClick={() => onNavigate("habits")}>
        View My Habits
      </button>
    </div>
  );
}

export default Dashboard;
