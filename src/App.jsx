
import AddHabit from "./pages/AddHabit";
import "./App.css";
import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Navbar from "./components/Navbar";

function App() {
  const [page, setPage] = useState("login");
  const [userName, setUserName] = useState("");
  const [habits, setHabits] = useState([
  { id: 1, name: "Read a book", completed: true },
  { id: 2, name: "Exercise for 30 minutes", completed: false },
  { id: 3, name: "Drink 8 glasses of water", completed: true },
  { id: 4, name: "Learn something new", completed: false },
  { id: 5, name: "Go to bed before 11 PM", completed: false },
]);

  const handleLogin = (email) => {
    setUserName(email.split("@")[0]);
    setPage("dashboard");
  };

  const handleRegister = (name, email) => {
    setUserName(name);
    setPage("dashboard");
  };

  const handleAddHabit = (name) => {
    const newHabit = {
      id: Date.now(),
      name: name,
      completed: false,
    };

    setHabits([...habits, newHabit]);
  };

  const handleToggleHabit = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  const handleDeleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  const handleLogout = () => {
    setUserName("");
    setPage("login");
  };

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onRegister={() => setPage("register")}
      />
    );
  }

  if (page === "register") {
    return (
      <Register
        onRegister={handleRegister}
        onLogin={() => setPage("login")}
      />
    );
  }

  return (
    <>
      <Navbar
        userName={userName}
        onNavigate={setPage}
        onLogout={handleLogout}
        currentPage={page}
      />
      {page === "addHabit" && (
  <AddHabit
    onAddHabit={handleAddHabit}
    onNavigate={setPage}
  />
)}
      {page === "dashboard" && (
        <Dashboard
          userName={userName}
          habits={habits}
          onNavigate={setPage}
        />
      )}

      {page === "habits" && (
        <Habits
          habits={habits}
          onAddHabit={handleAddHabit}
          onToggleHabit={handleToggleHabit}
          onDeleteHabit={handleDeleteHabit}
        />
      )}
    </>
  );
}

export default App;
