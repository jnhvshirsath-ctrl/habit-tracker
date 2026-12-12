
function Navbar({ userName, onNavigate, onLogout, currentPage }) {
  return (
    <nav className="navbar">
      <h2>☑ Habit Tracker</h2>

      <div className="nav-links">
        <button
          className={currentPage === "dashboard" ? "active" : ""}
          onClick={() => onNavigate("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={currentPage === "habits" ? "active" : ""}
          onClick={() => onNavigate("habits")}
        >
          My Habits
        </button>

        <span>Hi, {userName}</span>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
  