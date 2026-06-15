import { useState } from "react";
import Login from "./components/Login";
import StudentRecords from "./components/StudentRecords";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("student-session") === "active",
  );
  const [message, setMessage] = useState("");

  function handleLoginSuccess() {
    localStorage.setItem("student-session", "active");
    setIsLoggedIn(true);
  }

  function handleLogout() {
    localStorage.removeItem("student-session");
    setIsLoggedIn(false);
  }

  if (!isLoggedIn) {
    return (
      <Login
        screen={screen}
        setScreen={setScreen}
        onLoginSuccess={handleLoginSuccess}
        message={message}
        setMessage={setMessage}
      />
    );
  }

  return <StudentRecords onLogout={handleLogout} />;
}

